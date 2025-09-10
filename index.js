console.log("Starting with js");
let songs = [];
let currentSong = new Audio();
let songNumber = 0;
let currFolder;
let title = [];
let currTitle = 0;
async function getSongs(folder) {
    // console.log(folder)
    currFolder = folder;
    let a = await fetch(`http://127.0.0.1:5500/songs/${currFolder}/`);
    let res = await a.text();
    // console.log(res);
    let div = document.createElement("div");
    div.innerHTML = res;
    let as = div.getElementsByTagName("a");
    for (let i = 0; i < as.length; i++) {
        let element = as[i];
        if (element.href.endsWith(".mp3")) {
            // console.log(element.href);

            songs.push(element.href);
            // songTitle.push(element.title.slice(0,element.title.length-4));
        }
    }
    // console.log((songs));

    return songs;
}
function playMusic(songName, paused = false) {
    // console.log("hihi")
    // console.log("songName=",songName);
    let song = `songs/${currFolder}/` + encodeURIComponent(songName) + ".mp3";
    let play = document.querySelector("#play");
    let songUrl = "http://127.0.0.1:5500/" + (song);
    // console.log(songUrl);
    currentSong.src = song;
    songNumber = songs.indexOf(songUrl);
    if (paused) {
        currentSong.pause();
        play.src = "svgs/play.svg";
        // console.log("song is paused")
    } else {
        currentSong.play();
        play.src = "svgs/pause.svg";
        // console.log("song is playing")
    }

    let songinfo = document.querySelector(".songinfo");
    songinfo.innerText = songName;
    let timer = document.querySelector(".timer");
    let durationMin;
    let durationSec;
    let circle = document.querySelector(".circle");
    let t;
    function updateTime() {
        let currTimeMin = parseInt(currentSong.currentTime / 60);
        let currTimeSec = parseInt(currentSong.currentTime % 60);
        timer.innerText = `${currTimeMin}:${currTimeSec}/${durationMin}:${durationSec}`;
        //handling circle
        circle.style.left = (100 * currentSong.currentTime / currentSong.duration) + "%";
    }
    currentSong.addEventListener("loadedmetadata", () => {
        durationMin = parseInt(currentSong.duration / 60);
        durationSec = parseInt(currentSong.duration % 60);
        updateTime();
    })
    currentSong.addEventListener("timeupdate",updateTime);
    // setInterval(updateTime, 1000);

}
async function getAlbum() {
    let album = await fetch(`http://127.0.0.1:5500/songs`);
    let res = await album.text();
    let div = document.createElement("div");
    div.innerHTML = res;
    title;
    let temp = div.querySelector("#files").getElementsByTagName("a");
    // console.log(temp.innerHTML)

    let cardContainer = document.querySelector(".cardContainer");
    for (i of temp) {
        if (i.href.startsWith("http://127.0.0.1:5500/songs/")) {
            title.push(i.title);
            //setting the cards
            cardContainer.innerHTML = cardContainer.innerHTML + `
            <div class="card">
                        <div class="play">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                            <circle cx="256" cy="256" r="256" fill="#00FF00" />
                            <polygon points="200,150 200,362 360,256" fill="black" />
                            </svg>
                        </div>

                        <img src="	https://i.scdn.co/image/ab67616d00001e0295c503f1de8a9c978dca2209">
                        <h3>${i.title}</h3>
                        <p>Hits to boost your mood and fill you with happiness!</p>
                    </div>`

        }
    }

}
function updateSongList() {
    playMusic(decodeURIComponent(songs[songNumber]).split("/")[5].slice(0, this.length - 4), true);
    let songContainer = document.querySelector(".songContainer");
    songContainer.innerHTML = "";
    songs.forEach((e) => {
        // console.log(decodeURIComponent(title))
        songContainer.innerHTML = songContainer.innerHTML + `<li>
                            <img class="invert" src="svgs/music.svg" alt="music-svg">
                            <div class="info">
                                <div>${decodeURIComponent(e).split("/")[5].slice(0, this.length - 4)}</div>
                                <div>Rumman</div>
                            </div>
                            <div class="playnow">
                                <span>Play now</span>
                                <img class="invert" src="svgs/play.svg" alt="play-svg">
                            </div>
                        </li>`
    })
}

async function main() {
    //handling album
    await getAlbum();

    await getSongs(title[currTitle]);
    // console.log(songs[0].split("/")[5].replaceAll("%20", " ").slice(0, this.length - 4))
    updateSongList();

    //handling slecting song from the left side of song list
    let songContainer = document.querySelector(".songContainer");
    songContainer.addEventListener("click", (event) => {
        let songName = event.target.closest("li").querySelector(".info>div").innerHTML;
        console.log(songName)
        playMusic(songName);
    })

    let play = document.querySelector("#play");
    play.addEventListener("click", () => {
        if (currentSong.paused) {
            play.src = "svgs/pause.svg";
            currentSong.play();
        }
        else {
            play.src = "svgs/play.svg";
            currentSong.pause();
        }
    })

    //handling seekbar 
    let seekbar = document.querySelector(".seekbar");
    seekbar.addEventListener("click", (e) => {
        let circle = document.querySelector(".circle");
        circle.style.left = e.offsetX * 100 / e.target.getBoundingClientRect().width + "%";
        currentSong.currentTime = (e.offsetX / e.target.getBoundingClientRect().width) * currentSong.duration;
    })

    ///eventListener to handle hamburger
    let hamburger = document.querySelector(".hamburger");
    let left = document.querySelector(".left");
    hamburger.addEventListener("click", (e) => {
        left.style.left = "0%";
    })
    //handling closing of hamburger
    let close = document.querySelector(".close");
    close.addEventListener("click", () => {
        left.style.left = "-120%";
    })

    //handling previous and next
    let prev = document.getElementById("previous");
    let next = document.getElementById("next");
    prev.addEventListener("click", () => {
        songNumber = (songNumber - 1 + songs.length) % songs.length;
        let song = decodeURIComponent(songs[songNumber]).split("/")[5].slice(0, this.length - 4);
        // console.log(songNumber)
        playMusic(song);
    })
    next.addEventListener("click", () => {
        songNumber = (songNumber + 1) % songs.length;
        let song = decodeURIComponent(songs[songNumber]).split("/")[5].slice(0, this.length - 4);
        // console.log(songNumber,"/",songs.length)
        // console.log("song=",song)
        playMusic(song);
    })

    //handling volume
    let vol = document.querySelector(".volume").getElementsByTagName("input")[0];
    vol.addEventListener("change", (e) => {
        currentSong.volume = e.target.value / 100;
    })

    //handling selection of album 
    let cards = document.querySelectorAll(".card");
    cards.forEach((card) => {
        // console.log(card);
        card.addEventListener("click", async () => {
            let h3 = card.querySelector("h3");
            currTitle = title.indexOf(h3.innerText)
            // console.log(title[currTitle]);
            songs = [];
            songNumber = 0;
            await getSongs(title[currTitle]);
            updateSongList();
        })
    })

    //muting and un muting
    let volImage = document.querySelector(".volImage");
    volImage.addEventListener("click", ()=>{
        if(volImage.src.includes("volume.svg")){
            volImage.src = "svgs/mute.svg";
            currentSong.muted = true;
        }
        else{
            volImage.src = "svgs/volume.svg";
            currentSong.muted = false;
        }

    }) 
}
main()
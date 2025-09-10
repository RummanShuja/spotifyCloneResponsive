-----

# 🎵 Responsive Spotify Clone

A responsive web-based clone of the Spotify user interface, built with pure **HTML, CSS, and vanilla JavaScript**. This project focuses on recreating the look, feel, and core music playback functionalities of Spotify, including dynamic playlist loading and a fully functional music player. It's designed to be fully responsive, providing an optimal experience on both desktop and mobile devices.

-----

## ✨ Features

  * **Dynamic Content Loading**: Albums and songs are dynamically fetched from a local folder structure and displayed in the UI.
  * **Full Playback Controls**: Play, pause, skip to the next or previous track.
  * **Interactive UI Elements**:
      * A functional **seekbar** to navigate through the current track.
      * A **volume control** slider and a mute button.
      * Visual feedback for the currently playing song.
  * **Album/Playlist Switching**: Click on any album card to instantly load and play its songs.
  * **Responsive Design**: The layout seamlessly adapts to different screen sizes.
      * On smaller screens, the left-hand menu collapses into a hamburger-triggered sidebar.
      * The main content and player controls adjust for optimal mobile viewing.

-----

## 🛠️ Technologies Used

  * **HTML5**: For the structure and layout of the application.
  * **CSS3**: For all styling, including Flexbox for layout and media queries for responsiveness.
  * **Vanilla JavaScript**: For all logic, including fetching songs, DOM manipulation, and handling audio playback with the Web Audio API.

-----

## 🚀 Getting Started

To run this project locally, you'll need a local web server to handle the `fetch` requests for songs. The popular **Live Server** extension for VS Code is recommended.

### Prerequisites

  * A modern web browser.
  * A local web server (like the VS Code Live Server extension).

### Installation & Setup

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/RummanShuja/spotifyCloneResponsive.git
    ```

2.  **Set up the music directory:**
    The JavaScript code is designed to fetch music from a `/songs/` directory. You must create this folder structure in the root of the project and add your MP3 files.

    Your final folder structure should look like this:

    ```
    project-root/
    ├── songs/
    │   ├── [Your First Album Name]/
    │   │   ├── song1.mp3
    │   │   └── song2.mp3
    │   └── [Your Second Album Name]/
    │       ├── songA.mp3
    │       └── songB.mp3
    ├── svgs/
    │   └── (all your svg files)
    ├── index.html
    ├── style.css
    └── index.js
    ```

3.  **Run the project:**

      * Open the project folder in VS Code.
      * Right-click on `index.html` and select "Open with Live Server".
      * The application will open in your default browser, and you can start playing music\!

-----

## 📂 Code Overview

  * **`index.html`**: Contains the basic structure of the application, including the left menu, main content area, and the playbar.
  * **`style.css`**: Handles all the styling. It uses Flexbox for layout and includes `@media` queries to ensure the design is fully responsive.
  * **`index.js`**: The heart of the application. This file controls:
      * Fetching albums and song lists.
      * Handling all audio playback events (`play`, `pause`, `timeupdate`, etc.).
      * Updating the DOM to reflect the current song and playback state.
      * Managing all event listeners for buttons, the seekbar, and volume controls.
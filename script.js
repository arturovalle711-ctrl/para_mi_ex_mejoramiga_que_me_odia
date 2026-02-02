const video = document.getElementById("videoPlayer");
const playBtn = document.querySelector(".btn");

video.src = "ramo-py.mp4";

video.muted = true;

// Play / Stop con íconos Font Awesome
playBtn.addEventListener("click", () => {
    if (video.paused || video.ended) {
        video.currentTime = 0; // opcional
        video.play();
    }
});


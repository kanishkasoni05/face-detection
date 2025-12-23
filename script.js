document.getElementById("startBtn").addEventListener("click", () => {
    fetch("/start_camera", { method: "POST" }).then(() => {
        const feed = document.getElementById("cameraFeed");
        feed.innerHTML = "";  // Clear any existing video

        const img = document.createElement("img");
        img.src = "/video_feed";
        img.width = 640;
        img.height = 480;
        feed.appendChild(img);
    });
});

document.getElementById("stopBtn").addEventListener("click", () => {
    fetch("/stop_camera", { method: "POST" }).then(() => {
        document.getElementById("cameraFeed").innerHTML = "";
    });
});
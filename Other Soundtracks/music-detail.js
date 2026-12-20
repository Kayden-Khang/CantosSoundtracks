
const params = new URLSearchParams(window.location.search);
const trackId = params.get("id");

const audio = document.getElementById("track-audio");
const playButton = document.getElementById("play-button");

let previewUrl = null;

// Lấy thông tin bài hát
async function loadTrack() {

    if (!trackId || !/^\d+$/.test(trackId)) {
        document.getElementById("track-name").textContent =
            "Song not found";
        return;
    }

    try {
        const res = await fetch(
            `https://itunes.apple.com/lookup?id=${encodeURIComponent(trackId)}&country=us`
        );

        if (!res.ok) {
            throw new Error("API request failed");
        }

        const data = await res.json();

        if (data.resultCount === 0) {
            throw new Error("Song not found");
        }

        const song = data.results[0];

        // Hiển thị thông tin
        document.getElementById("track-name").textContent =
            song.trackName;

        document.getElementById("track-artist").textContent =
            "by " + song.artistName;

        document.getElementById("track-cover").src =
            song.artworkUrl100.replace("100x100", "600x600");

        document.getElementById("track-meta").textContent =
            song.collectionName || "Single";

        // Lấy đường dẫn nhạc
        previewUrl = song.previewUrl;

        console.log("Preview URL:", previewUrl);

        if (previewUrl) {
            audio.src = previewUrl;
            audio.load();
            playButton.disabled = false;
        } else {
            playButton.disabled = true;
            playButton.textContent = "Unavailable";
        }

    } catch (error) {
        console.error("Error loading track:", error);

        document.getElementById("track-name").textContent =
            "Unable to load song";
    }
}


// Play / Pause
playButton.addEventListener("click", async () => {

    if (!previewUrl) {
        alert("Preview is not available for this song.");
        return;
    }

    if (audio.paused) {

        try {
            await audio.play();
            playButton.textContent = "❚❚";
            playButton.setAttribute("aria-label", "Pause track");

        } catch (error) {
            console.error("Cannot play audio:", error);
        }

    } else {

        audio.pause();
        playButton.textContent = "▶";
        playButton.setAttribute("aria-label", "Play track");

    }

});


// Khi bài hát kết thúc
audio.addEventListener("ended", () => {
    playButton.textContent = "▶";
    playButton.setAttribute("aria-label", "Play track");
});


// Khi audio bị dừng
audio.addEventListener("pause", () => {
    playButton.textContent = "▶";
});


// Khi audio đang phát
audio.addEventListener("play", () => {
    playButton.textContent = "❚❚";
});


// Load bài hát
loadTrack();

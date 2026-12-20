const playButton = document.getElementById('play-button'); // Button for the selected track.
const trackAudio = document.getElementById('track-audio'); // Audio controlled by this page.
const backgroundAudio = document.getElementById('background-music'); // Site-wide background music.
let backgroundWasPlaying = false; // Remembers whether background music should resume later.

function updatePlayButton() {
    const isPlaying = !trackAudio.paused; // Keep the button display matched to the audio state.
    playButton.classList.toggle('is-playing', isPlaying);
    playButton.textContent = isPlaying ? '❚❚' : '▶';
    playButton.setAttribute('aria-label', isPlaying ? 'Pause track' : 'Play track');
}

playButton.addEventListener('click', (event) => {
    event.stopPropagation(); // Prevent the global music click handler from restarting background audio.

    if (trackAudio.paused) {
        backgroundWasPlaying = !backgroundAudio.paused; // Save the current background music state.
        backgroundAudio.pause();
        trackAudio.play().catch(() => {});
    } else {
        trackAudio.pause(); // The pause handler restores background music when appropriate.
    }
});

trackAudio.addEventListener('play', updatePlayButton);
trackAudio.addEventListener('pause', () => {
    updatePlayButton();
    if (backgroundWasPlaying) {
        backgroundAudio.play().catch(() => {}); // Resume only if it was playing before the track started.
        backgroundWasPlaying = false; // Restart the music state for the next time the track is played.
    }
});
trackAudio.addEventListener('ended', updatePlayButton);
updatePlayButton();
const audio1 = document.getElementById('audio-countdown');
const audio2 = document.getElementById('audio-celebration');
const overlay = document.getElementById('interaction-overlay');

// ********************************************
// التاريخ المستهدف (1 يناير 2026)
// ********************************************
const targetDate = new Date("Jan 1, 2026 00:00:00").getTime();

overlay.addEventListener('click', () => {
    overlay.style.display = 'none';
    audio1.play().catch(e => console.log("Audio failed:", e));
    updateCountdown();
});

function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
        handleTransition();
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').innerText = days.toString().padStart(2, '0');
    document.getElementById('hours').innerText = hours.toString().padStart(2, '0');
    document.getElementById('minutes').innerText = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').innerText = seconds.toString().padStart(2, '0');

    requestAnimationFrame(updateCountdown);
}

function handleTransition() {
    const loader = document.getElementById('loader');
    const main = document.getElementById('main-content');

    fadeOutAudio(audio1, () => {
        audio1.pause();
        audio2.play();
    });

    loader.style.opacity = '0';
    setTimeout(() => {
        loader.style.display = 'none';
        main.style.display = 'flex';
        setTimeout(() => main.style.opacity = '1', 100); 
    }, 1500);
}

function fadeOutAudio(audio, callback) {
    let volume = 1;
    const fadeInterval = setInterval(() => {
        if (volume > 0.1) {
            volume -= 0.1;
            audio.volume = volume;
        } else {
            clearInterval(fadeInterval);
            audio.volume = 0;
            callback();
        }
    }, 150);
}
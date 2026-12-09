const pad = (value) => String(value).padStart(2, '0');

function formatTimeLeft(milliseconds) {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const time = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;

    return days > 0 ? `${days}d ${time}` : time;
}

export function initCountdowns() {
    const timers = document.querySelectorAll('[data-countdown]');
    if (!timers.length) return;

    const tick = () => {
        timers.forEach((timer) => {
            const timeLeft = new Date(timer.dataset.countdown) - Date.now();
            timer.textContent = timeLeft > 0 ? formatTimeLeft(timeLeft) : 'Ended';
        });
    };

    tick();
    setInterval(tick, 1000);
}
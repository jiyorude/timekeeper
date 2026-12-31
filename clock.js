const clock = document.getElementById('clock');
const copy = document.getElementById('copy');

clock.textContent = "Loading...";
copy.textContent = "Loading...";

const updateYear = () => {
    const now = new Date();
    const year = now.getFullYear();
    const footerString = `&copy; ${year} - ROC van Amsterdam`;
    copy.innerHTML = footerString;
}

const updateClock = () => {
    const now = new Date();

    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String (now.getSeconds()).padStart(2, '0');

    const timeString = `${hours}:${minutes}:${seconds}`;
    clock.textContent = timeString;
}

updateYear();
updateClock();

console.log("Made with love by Jordy Veenstra");

setInterval(() => {
    updateClock();
}, 1000);
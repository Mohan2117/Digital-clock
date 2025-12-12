let is24Hour = false;

const clockEl = document.getElementById("clock");
const toggleFormatBtn = document.getElementById("toggleFormat");
const toggleThemeBtn = document.getElementById("toggleTheme");

function pad(n) {
    return String(n).padStart(2, "0");
}

function updateClock() {
    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let session = "";

    if (!is24Hour) {
        session = hours >= 12 ? "PM" : "AM";
        if (hours === 0) hours = 12;
        else if (hours > 12) hours -= 12;
    }

    const hh = pad(hours);
    const mm = pad(minutes);
    const ss = pad(seconds);

    clockEl.textContent = is24Hour
        ?` ${hh}:${mm}:${ss}`
        : `${hh}:${mm}:${ss} ${session}`;
}

updateClock();
setInterval(updateClock, 1000);

toggleFormatBtn.addEventListener("click", () => {
    is24Hour = !is24Hour;
    toggleFormatBtn.textContent = is24Hour ? "Switch to 12 Hour" : "Switch to 24 Hour";
    updateClock();
});

toggleThemeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    toggleThemeBtn.textContent = 
        document.body.classList.contains("dark") ? "Light Mode" : "Dark Mode";
});
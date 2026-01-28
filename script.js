function updateClock() {
    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    let day = now.getDate();
    let month = now.getMonth() + 1;
    let year = now.getFullYear();

    // Formatierung
    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    day = String(day).padStart(2, "0");
    month = String(month).padStart(2, "0");

    document.getElementById("time").textContent = `${hours}:${minutes}:${seconds}`;
    document.getElementById("date").textContent = `${day}.${month}.${year}`;

    setDayTimeBackground(now.getHours());
}

function setDayTimeBackground(hour) {
    document.body.className = "";

    if (hour >= 6 && hour < 11) {
        document.body.classList.add("morning");
    } else if (hour >= 11 && hour < 18) {
        document.body.classList.add("day");
    } else if (hour >= 18 && hour < 21) {
        document.body.classList.add("evening");
    } else {
        document.body.classList.add("night");
    }
    document.getElementById("stars").style.display =
    document.body.classList.contains("night") ? "block" : "none";

}

setInterval(updateClock, 1000);
updateClock();

function createStars(amount = 80) {
    const starsContainer = document.getElementById("stars");
    starsContainer.innerHTML = "";

    for (let i = 0; i < amount; i++) {
        const star = document.createElement("div");
        star.classList.add("star");

        star.style.top = Math.random() * 100 + "%";
        star.style.left = Math.random() * 100 + "%";
        star.style.animationDuration = (Math.random() * 2 + 1) + "s";

        starsContainer.appendChild(star);
    }
}

createStars();

function createClouds(amount = 6) {
    const cloudsContainer = document.querySelector(".clouds");
    cloudsContainer.innerHTML = "";

    for (let i = 0; i < amount; i++) {
        const cloud = document.createElement("div");
        cloud.classList.add("cloud");

        cloud.style.top = Math.random() * 40 + "%";
        cloud.style.animationDuration = (60 + Math.random() * 60) + "s";
        cloud.style.animationDelay = (-Math.random() * 60) + "s";
        cloud.style.transform = `scale(${Math.random() * 0.6 + 0.6})`;

        cloudsContainer.appendChild(cloud);
    }
}

createClouds();

const effects = document.getElementById("effects");
let rainActive = false;

function getSeason() {
    const month = new Date().getMonth() + 1;
    if (month >= 3 && month <= 5) return "spring";
    if (month >= 6 && month <= 8) return "summer";
    if (month >= 9 && month <= 11) return "autumn";
    return "winter";
}

function clearEffects() {
    effects.innerHTML = "";
}

function createLeaves(amount = 15) {
    for (let i = 0; i < amount; i++) {
        const leaf = document.createElement("div");
        leaf.className = "leaf";
        leaf.style.left = Math.random() * 100 + "%";
        leaf.style.animationDuration = (6 + Math.random() * 6) + "s";
        leaf.style.background = ["#ff9933", "#ffcc66", "#cc6600"][Math.floor(Math.random()*3)];
        effects.appendChild(leaf);
    }
}

function createSnow(amount = 40) {
    for (let i = 0; i < amount; i++) {
        const snow = document.createElement("div");
        snow.className = "snowflake";
        snow.style.left = Math.random() * 100 + "%";
        snow.style.animationDuration = (5 + Math.random() * 5) + "s";
        snow.style.opacity = Math.random();
        effects.appendChild(snow);
    }
}

function createRain(amount = 60) {
    for (let i = 0; i < amount; i++) {
        const rain = document.createElement("div");
        rain.className = "raindrop";
        rain.style.left = Math.random() * 100 + "%";
        rain.style.animationDuration = (0.8 + Math.random()) + "s";
        effects.appendChild(rain);
    }
}

function createFireflies(amount = 12) {
    for (let i = 0; i < amount; i++) {
        const fly = document.createElement("div");
        fly.className = "firefly";
        fly.style.left = Math.random() * 100 + "%";
        fly.style.top = (40 + Math.random() * 40) + "%";
        effects.appendChild(fly);
    }
}

/* 🌧️ Zufallsregen */
function randomRain() {
    if (rainActive) return;

    if (Math.random() < 0.15) {
        rainActive = true;
        createRain();

        setTimeout(() => {
            clearRain();
            rainActive = false;
        }, 15000 + Math.random() * 15000);
    }
}

function clearRain() {
    document.querySelectorAll(".raindrop").forEach(e => e.remove());
}

/* 🌙 Nacht-Logik */
let nightCounter = 0;

function handleNightEffects() {
    const isNight = document.body.classList.contains("night");
    const season = getSeason();

    clearEffects();

    if (season === "autumn") createLeaves();
    if (season === "winter") createSnow();

    if (isNight) {
        nightCounter++;

        if (nightCounter % 2 === 0) {
            createFireflies();
        }
    }
}

/* ⏱️ Alle 60 Sekunden neu prüfen */
setInterval(() => {
    handleNightEffects();
    randomRain();
}, 60000);

handleNightEffects();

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


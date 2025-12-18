function updateClock() {
    let now = new Date();

    // ===== الوقت =====
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    if (hours < 10) hours = "0" + hours;
    if (minutes < 10) minutes = "0" + minutes;
    if (seconds < 10) seconds = "0" + seconds;

    document.getElementById("clock").textContent =
        hours + ":" + minutes + ":" + seconds;

    // ===== اسم اليوم =====
    let days = [
        "Sunday", "Monday", "Tuesday",
        "Wednesday", "Thursday", "Friday", "Saturday"
    ];
    document.getElementById("day").textContent = days[now.getDay()];

    // ===== التاريخ بالأرقام =====
    let day = now.getDate();
    let month = now.getMonth() + 1; 
    let year = now.getFullYear();

    if (day < 10) day = "0" + day;
    if (month < 10) month = "0" + month;

    document.getElementById("date").textContent =
        day + ":" + month + ":" + year;
}

// تشغيل الساعة
updateClock();
setInterval(updateClock, 1000);

var hrsEl = document.getElementById("hrs");
var minsEl = document.getElementById("mins");
var secsEl = document.getElementById("secs");
var secTile = document.getElementById("secTile");
var secDots = document.getElementById("secDots");
var ampmEl = document.getElementById("ampmText");
var greetingEl = document.getElementById("greetingText");
var dayEl = document.getElementById("dayText");
var dateEl = document.getElementById("dateText");
var formatBtn = document.getElementById("formatBtn");
var secBtn = document.getElementById("secBtn");

var is24 = false;
var showSeconds = true;

function twoDigit(n) {
  if (n < 10) {
    return "0" + n;
  }
  return String(n);
}

function getGreeting(hour) {
  if (hour >= 5 && hour < 12) {
    return "Good Morning";
  } else if (hour >= 12 && hour < 17) {
    return "Good Afternoon";
  } else if (hour >= 17 && hour < 21) {
    return "Good Evening";
  } else {
    return "Good Night";
  }
}

function runClock() {
  var now = new Date();
  var h = now.getHours();
  var m = now.getMinutes();
  var s = now.getSeconds();

  var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  greetingEl.textContent = getGreeting(h);

  if (is24) {
    hrsEl.textContent = twoDigit(h);
    ampmEl.textContent = "24H";
  } else {
    var period = h >= 12 ? "PM" : "AM";
    var h12 = h % 12;
    if (h12 === 0) {
      h12 = 12;
    }
    hrsEl.textContent = twoDigit(h12);
    ampmEl.textContent = period;
  }

  minsEl.textContent = twoDigit(m);
  secsEl.textContent = twoDigit(s);

  dayEl.textContent = days[now.getDay()];
  dateEl.textContent = now.getDate() + " " + months[now.getMonth()] + ", " + now.getFullYear();
}

formatBtn.addEventListener("click", function () {
  is24 = !is24;
  if (is24) {
    formatBtn.textContent = "12-hour";
  } else {
    formatBtn.textContent = "24-hour";
  }
  runClock();
});

secBtn.addEventListener("click", function () {
  showSeconds = !showSeconds;
  if (showSeconds) {
    secTile.classList.remove("hide");
    secDots.classList.remove("hide");
    secBtn.textContent = "Hide sec";
  } else {
    secTile.classList.add("hide");
    secDots.classList.add("hide");
    secBtn.textContent = "Show sec";
  }
});

runClock();
setInterval(runClock, 1000);
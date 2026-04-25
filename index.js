var hour = document.getElementById("hour");
var minutes = document.getElementById("minutes");
var ampm = document.getElementById("ampm")
var seconds = document.getElementById("seconds");
function updateClock() {
  const today = new Date();
    ap = "Am";

 hour.textContent = today.getHours();
 minutes.textContent = today.getMinutes();
 seconds.textContent = today.getSeconds();

 if (today.getHours() > 12) {
    ap = 'PM'
    ampm.innerText = ap;
}
}
setInterval(updateClock, 100);
updateClock();




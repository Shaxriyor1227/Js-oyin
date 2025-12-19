let level = 0;

function levelUp() {
  level++;
  document.getElementById("level").innerText = "Level: " + level;

  if (level >= 5) {
    document.body.style.background = "darkred";
  }
}
if (level === 3) {
  document.querySelector("button").style.background = "green";
}

const canvas = document.getElementById("progressChart");
const ctx = canvas.getContext("2d");

canvas.width = 160;
canvas.height = 160;

const progress = 0; // change later

// Background circle
ctx.lineWidth = 10;
ctx.strokeStyle = "#333";
ctx.beginPath();
ctx.arc(80, 80, 60, 0, Math.PI * 2);
ctx.stroke();

// Progress arc
ctx.strokeStyle = "#ff66ff";
ctx.beginPath();
ctx.arc(
  80,
  80,
  60,
  -Math.PI / 2,
  -Math.PI / 2 + (Math.PI * 2 * progress) / 100
);
ctx.stroke();

// Text
ctx.fillStyle = "#fff";
ctx.font = "bold 26px Arial";
ctx.textAlign = "center";
ctx.textBaseline = "middle";
ctx.fillText(progress + "%", 80, 80);

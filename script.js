
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
let rockets = [];

const colors = [
  "#ffcf68",
  "#ff477e",
  "#45eaff",
  "#ffffff",
  "#b66cff",
  "#ff9d38"
];

class Particle {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;

    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 5 + 1;

    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;

    this.alpha = 1;
    this.size = Math.random() * 3 + 1;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    this.vy += 0.035;
    this.vx *= 0.99;
    this.vy *= 0.99;

    this.alpha -= 0.012;
  }

  draw() {
    ctx.globalAlpha = Math.max(0, this.alpha);
    ctx.fillStyle = this.color;

    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalAlpha = 1;
  }
}

function explode(x, y) {
  const color = colors[
    Math.floor(Math.random() * colors.length)
  ];

  for (let i = 0; i < 100; i++) {
    particles.push(new Particle(x, y, color));
  }
}

function launch() {
  const x = Math.random() * canvas.width;
  const y = Math.random() * canvas.height * 0.5 + 50;

  explode(x, y);
}

function fireworks() {
  if (Math.random() < 0.06) {
    launch();
  }

  particles.forEach((p, i) => {
    p.update();
    p.draw();

    if (p.alpha <= 0) {
      particles.splice(i, 1);
    }
  });
}

function animate() {
  ctx.fillStyle = "rgba(1, 4, 15, 0.18)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  fireworks();

  requestAnimationFrame(animate);
}

animate();

// Countdown
let count = 3;

const countdown = document.getElementById("countdown");
const greeting = document.getElementById("greeting");

countdown.innerText = count;

const timer = setInterval(() => {
  count--;

  if (count > 0) {
    countdown.innerText = count;
  } else {
    clearInterval(timer);

    countdown.style.display = "none";
    greeting.classList.add("show");

    for (let i = 0; i < 15; i++) {
      setTimeout(launch, i * 300);
    }
  }
}, 1000);

// Resize
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

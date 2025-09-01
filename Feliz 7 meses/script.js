// ===== Contador =====
const inicio = new Date(2025, 1, 7); // 07/02/2025

function atualizarContador() {
  const agora = new Date();

  let anos = agora.getFullYear() - inicio.getFullYear();
  let meses = agora.getMonth() - inicio.getMonth();
  let dias = agora.getDate() - inicio.getDate();

  if (dias < 0) {
    meses--;
    const mesAnterior = new Date(agora.getFullYear(), agora.getMonth(), 0).getDate();
    dias += mesAnterior;
  }

  if (meses < 0) {
    anos--;
    meses += 12;
  }

  const diff = agora - inicio;
  const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diff / (1000 * 60)) % 60);
  const segundos = Math.floor((diff / 1000) % 60);

  document.getElementById("tempo-juntos").innerText =
    `${anos} anos, ${meses} meses, ${dias} dias, ${horas}h ${minutos}m ${segundos}s 💖`;
}

setInterval(atualizarContador, 1000);
atualizarContador();

// ===== Surpresa =====
function mostrarSurpresa() {
  const surpresa = document.getElementById("surpresa");
  surpresa.classList.remove("oculto");
}

// ===== Corações caindo =====
const canvas = document.getElementById("hearts");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const hearts = [];
function Heart(x, y, size, speed) {
  this.x = x;
  this.y = y;
  this.size = size;
  this.speed = speed;
}
function drawHeart(x, y, size) {
  ctx.fillStyle = "rgba(255,0,100,0.7)";
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(x, y - size / 2, x - size, y - size / 2, x - size, y);
  ctx.bezierCurveTo(x - size, y + size, x, y + size * 1.5, x, y + size * 2);
  ctx.bezierCurveTo(x, y + size * 1.5, x + size, y + size, x + size, y);
  ctx.bezierCurveTo(x + size, y - size / 2, x, y - size / 2, x, y);
  ctx.fill();
}
function animateHearts() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (Math.random() < 0.05) {
    hearts.push(new Heart(Math.random() * canvas.width, 0, 10 + Math.random() * 20, 1 + Math.random() * 2));
  }
  hearts.forEach((h, i) => {
    h.y += h.speed;
    drawHeart(h.x, h.y, h.size);
    if (h.y > canvas.height) hearts.splice(i, 1);
  });
  requestAnimationFrame(animateHearts);
}
animateHearts();

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const dots = [];

for (let i = 0; i < 80; i++) {
  dots.push({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    vx: (Math.random() - 0.5) * 0.6,
    vy: (Math.random() - 0.5) * 0.6
  });
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < dots.length; i++) {
    const dot = dots[i];

    dot.x += dot.vx;
    dot.y += dot.vy;

    if (dot.x < 0 || dot.x > canvas.width) dot.vx *= -1;
    if (dot.y < 0 || dot.y > canvas.height) dot.vy *= -1;

    for (let j = i + 1; j < dots.length; j++) {
      const dot2 = dots[j];

      const dx = dot.x - dot2.x;
      const dy = dot.y - dot2.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 120) {
        ctx.beginPath();
        ctx.moveTo(dot.x, dot.y);
        ctx.lineTo(dot2.x, dot2.y);
        ctx.strokeStyle = `rgba(0,229,255,${0.12 - distance / 1200})`;
        ctx.stroke();
      }
    }

    ctx.beginPath();
    ctx.arc(dot.x, dot.y, 1.8, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0,229,255,.9)";
    ctx.shadowBlur = 8;
    ctx.shadowColor = "rgba(0,229,255,.6)";
    ctx.fill();
  }

  ctx.shadowBlur = 0;
  requestAnimationFrame(animateParticles);
}

animateParticles();


const langToggle = document.getElementById("langToggle");

langToggle.addEventListener("click", () => {
  const isSpanish = document.documentElement.lang === "es";

  if (isSpanish) {
    document.documentElement.lang = "en";

    document.querySelector("h1").innerHTML =
      'Gabriel Vega builds <span>fast</span>, secure and premium websites';

    document.querySelector("#services h2").textContent = "Services";
    document.querySelector("#projects h2").textContent = "Projects";
    document.querySelector("#testimonials h2").textContent = "Testimonials";
    document.querySelector("#contact h2").textContent = "Contact";

    langToggle.textContent = "ES / EN";
  } else {
    document.documentElement.lang = "es";

    document.querySelector("h1").innerHTML =
      'Gabriel Vega crea sitios <span>rápidos</span>, seguros y premium';

    document.querySelector("#services h2").textContent = "Servicios";
    document.querySelector("#projects h2").textContent = "Proyectos";
    document.querySelector("#testimonials h2").textContent = "Testimonios";
    document.querySelector("#contact h2").textContent = "Contacto";

    langToggle.textContent = "EN / ES";
  }
});
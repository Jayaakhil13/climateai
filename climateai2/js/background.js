/* js/background.js */
// Particle-based animated background system

let canvas, ctx;
let particles = [];
let bgState = 'sun';
let bgTemp = 24;
let bgAnimFrame;
let sunAngle = 0;

function initBackground() {
  canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  
  ctx = canvas.getContext('2d');
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  
  setBackground('sun');
  animateBackground();
}

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function setBackground(state, temp) {
  bgState = state;
  if (temp !== undefined) bgTemp = temp;
  particles = [];
  
  if (state === 'rain') {
    for (let i = 0; i < 180; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vy: 8 + Math.random() * 8,
        vx: -1 - Math.random() * 2,
        len: 12 + Math.random() * 18,
        alpha: 0.3 + Math.random() * 0.4
      });
    }
  } else if (state === 'snow') {
    for (let i = 0; i < 120; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vy: 0.8 + Math.random() * 1.5,
        vx: Math.sin(Math.random() * 6) * 0.8,
        r: 1.5 + Math.random() * 3,
        alpha: 0.4 + Math.random() * 0.5,
        t: Math.random() * 100
      });
    }
  } else if (state === 'quake') {
    for (let i = 0; i < 30; i++) {
      particles.push({
        x: canvas.width / 2,
        y: canvas.height / 2,
        vx: (Math.random() - 0.5) * 6,
        vy: (Math.random() - 0.5) * 6,
        r: 2 + Math.random() * 6,
        alpha: 0.6,
        life: 100 + Math.random() * 100
      });
    }
  } else { // sun
    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height * 0.6,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -0.2 - Math.random() * 0.3,
        r: 1 + Math.random() * 2,
        alpha: 0.2 + Math.random() * 0.3,
        t: Math.random() * 100
      });
    }
  }
}

function setBackgroundByTemp(temp) {
  bgTemp = temp;
  if (temp > 35 || temp < 5) {
    // Keep current state but temp affects gradient
  }
}

function getBackgroundGradient() {
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  
  if (bgTemp > 35) {
    grad.addColorStop(0, '#1a0505');
    grad.addColorStop(1, '#0d0000');
  } else if (bgTemp < 5) {
    grad.addColorStop(0, '#020d1f');
    grad.addColorStop(1, '#030712');
  } else if (bgState === 'rain') {
    grad.addColorStop(0, '#060d14');
    grad.addColorStop(1, '#030712');
  } else if (bgState === 'snow') {
    grad.addColorStop(0, '#060d18');
    grad.addColorStop(1, '#030712');
  } else if (bgState === 'quake') {
    grad.addColorStop(0, '#130808');
    grad.addColorStop(1, '#030712');
  } else {
    grad.addColorStop(0, '#070a0f');
    grad.addColorStop(1, '#030712');
  }
  return grad;
}

function animateBackground() {
  bgAnimFrame = requestAnimationFrame(animateBackground);
  if (!ctx || !canvas) return;
  
  ctx.fillStyle = getBackgroundGradient();
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  sunAngle += 0.005;
  
  if (bgState === 'sun') {
    drawSunScene();
  } else if (bgState === 'rain') {
    drawRainScene();
  } else if (bgState === 'snow') {
    drawSnowScene();
  } else if (bgState === 'quake') {
    drawQuakeScene();
  }
}

function drawSunScene() {
  const sx = canvas.width * 0.75;
  const sy = canvas.height * 0.25;
  const uvIntensity = Math.min(bgTemp / 40, 1);
  
  // Sun glow
  const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, 200 + uvIntensity * 100);
  glow.addColorStop(0, `rgba(255,200,60,${0.12 + uvIntensity * 0.1})`);
  glow.addColorStop(0.5, `rgba(255,150,30,0.04)`);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Sun rays
  for (let i = 0; i < 8; i++) {
    const a = sunAngle + (i / 8) * Math.PI * 2;
    ctx.strokeStyle = `rgba(255,200,60,0.04)`;
    ctx.lineWidth = 40;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + Math.cos(a) * 400, sy + Math.sin(a) * 400);
    ctx.stroke();
  }
  
  // Dust particles
  particles.forEach(p => {
    p.t += 0.02;
    p.x += p.vx + Math.sin(p.t) * 0.2;
    p.y += p.vy;
    if (p.y < -10) {
      p.y = canvas.height * 0.7;
      p.x = Math.random() * canvas.width;
    }
    ctx.fillStyle = `rgba(255,200,60,${p.alpha})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });
}

function drawRainScene() {
  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    if (p.y > canvas.height) {
      p.y = -20;
      p.x = Math.random() * canvas.width;
    }
    ctx.strokeStyle = `rgba(77,171,247,${p.alpha})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(p.x + p.vx * 2, p.y + p.len);
    ctx.stroke();
  });
}

function drawSnowScene() {
  particles.forEach(p => {
    p.t += 0.02;
    p.x += p.vx + Math.sin(p.t) * 0.4;
    p.y += p.vy;
    if (p.y > canvas.height) {
      p.y = -10;
      p.x = Math.random() * canvas.width;
    }
    ctx.fillStyle = `rgba(200,230,255,${p.alpha})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });
}

function drawQuakeScene() {
  // Add new particles randomly
  if (Math.random() < 0.03) {
    for (let i = 0; i < 15; i++) {
      particles.push({
        x: canvas.width * (0.3 + Math.random() * 0.4),
        y: canvas.height * (0.4 + Math.random() * 0.3),
        vx: (Math.random() - 0.5) * 5,
        vy: (Math.random() - 0.5) * 5,
        r: 1 + Math.random() * 3,
        alpha: 0.7,
        life: 60
      });
    }
  }
  
  // Update and draw particles
  particles = particles.filter(p => p.life === undefined || p.life > 0);
  particles.forEach(p => {
    if (p.life !== undefined) {
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 1;
      p.alpha *= 0.97;
    }
    ctx.fillStyle = `rgba(255,100,100,${p.alpha})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r || 3, 0, Math.PI * 2);
    ctx.fill();
  });
  
  // Shockwaves
  if (Math.random() < 0.01) {
    particles.push({
      wave: true,
      x: canvas.width / 2,
      y: canvas.height / 2,
      r: 10,
      maxR: 300,
      alpha: 0.4,
      life: 80
    });
  }
  
  particles.filter(p => p.wave).forEach(p => {
    p.r += 4;
    p.alpha *= 0.95;
    ctx.strokeStyle = `rgba(255,100,100,${p.alpha})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.stroke();
  });
}

// Expose functions globally
window.initBackground = initBackground;
window.setBackground = setBackground;
window.setBackgroundByTemp = setBackgroundByTemp;
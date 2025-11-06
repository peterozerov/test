document.addEventListener('DOMContentLoaded', () => {
  const reveals = document.querySelectorAll('.reveal');
  const requirementsSection = document.querySelector('#requirements');
  const requirementItems = Array.from(document.querySelectorAll('.requirements-list__item'));
  const glitchElements = document.querySelectorAll('.glitch');
  const programCards = document.querySelectorAll('.program-card');

  glitchElements.forEach((el) => {
    const text = el.textContent.trim();
    el.setAttribute('data-text', text);
  });

  programCards.forEach((card) => {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-expanded', 'false');

    const description = card.querySelector('p');
    if (description) {
      description.setAttribute('aria-hidden', 'true');
    }

    const toggleCard = () => {
      const isExpanded = card.classList.toggle('expanded');
      card.setAttribute('aria-expanded', String(isExpanded));
      if (description) {
        description.setAttribute('aria-hidden', String(!isExpanded));
      }
    };

    card.addEventListener('click', toggleCard);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggleCard();
      }
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');

          if (entry.target === requirementsSection) {
            revealRequirements();
          }

          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  reveals.forEach((section) => observer.observe(section));

  function revealRequirements() {
    requirementItems.forEach((item, index) => {
      setTimeout(() => {
        item.classList.add('visible');
      }, index * 180);
    });
  }

  // Particle canvas
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationId;

  function initCanvas() {
    cancelAnimationFrame(animationId);
    resizeCanvas();
    createParticles();
    animate();
  }

  function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
  }

  function createParticles() {
    particles = [];
    const count = window.innerWidth < 768 ? 50 : 90;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 2 + 1,
      });
    }
  }

  function drawParticles() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    const linkDistance = window.innerWidth < 768 ? 120 : 180;

    particles.forEach((p, idx) => {
      // update
      p.x += p.vx;
      p.y += p.vy;

      if (p.x <= 0 || p.x >= window.innerWidth) p.vx *= -1;
      if (p.y <= 0 || p.y >= window.innerHeight) p.vy *= -1;

      // draw node
      ctx.beginPath();
      ctx.fillStyle = 'rgba(0, 255, 153, 0.65)';
      ctx.shadowColor = 'rgba(0, 255, 153, 0.45)';
      ctx.shadowBlur = 8;
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.shadowColor = 'transparent';

      // lines to others
      for (let j = idx + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < linkDistance) {
          const opacity = 1 - dist / linkDistance;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(31, 157, 255, ${opacity * 0.35})`;
          ctx.lineWidth = 0.8;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
    });
  }

  function animate() {
    drawParticles();
    animationId = requestAnimationFrame(animate);
  }

  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      initCanvas();
    }, 200);
  });

  initCanvas();

  // subtle cursor pulse effect
  let cursorVisible = true;
  const heroCodeLines = document.querySelectorAll('.hero__code-line');
  if (heroCodeLines.length) {
    setInterval(() => {
      cursorVisible = !cursorVisible;
      heroCodeLines.forEach((line, index) => {
        if (index === heroCodeLines.length - 1) {
          line.textContent = cursorVisible ? '$ engage >_' : '$ engage  ';
        }
      });
    }, 700);
  }
});

/* ============================================================
   ROMANTIC BIRTHDAY WEBSITE — MASTER JAVASCRIPT
   Live Animations · Smooth Interactions · Pure Magic ✨
   ============================================================ */

(function () {
  'use strict';

  // ─── CONFIG ──────────────────────────────────────
  const CONFIG = {
    // Set your relationship start date here for the countdown
    relationshipStart: new Date('2022-12-22T00:00:00'),
    birthdayDate: 'May 3, 2026',
    starCount: 200,
    heartParticleCount: 25,
    confettiCount: 150,
  };

  // ─── PRELOADER ──────────────────────────────────
  window.addEventListener('load', () => {
    setTimeout(() => {
      const preloader = document.getElementById('preloader');
      if (preloader) {
        preloader.classList.add('hidden');
        setTimeout(() => preloader.remove(), 800);
      }
      initAll();
    }, 1500);
  });

  function initAll() {
    initStars();
    initFloatingHearts();
    initScrollAnimations();
    initCountdown();
    initWishesCarousel();
    initCakeInteraction();
    initDoYouLoveMe();
    initSideNav();
    initCursorTrail();
    initMusicToggle();
    initParallax();
    initTypewriter();
  }

  // ─── 1. STARS BACKGROUND ───────────────────────
  function initStars() {
    const canvas = document.getElementById('starsCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let stars = [];
    let shootingStars = [];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // Create stars
    for (let i = 0; i < CONFIG.starCount; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.3,
        speed: Math.random() * 0.3 + 0.05,
        opacity: Math.random(),
        opacityDir: Math.random() > 0.5 ? 1 : -1,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
      });
    }

    // Random shooting stars
    function addShootingStar() {
      shootingStars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height * 0.3,
        length: Math.random() * 80 + 40,
        speed: Math.random() * 8 + 6,
        angle: (Math.PI / 4) + (Math.random() * 0.3 - 0.15),
        opacity: 1,
        life: 0,
        maxLife: Math.random() * 40 + 30,
      });
    }

    setInterval(() => {
      if (Math.random() > 0.5) addShootingStar();
    }, 3000);

    function animateStars() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw stars
      stars.forEach((star) => {
        star.opacity += star.opacityDir * star.twinkleSpeed;
        if (star.opacity >= 1) { star.opacity = 1; star.opacityDir = -1; }
        if (star.opacity <= 0.2) { star.opacity = 0.2; star.opacityDir = 1; }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.fill();

        // Subtle glow for larger stars
        if (star.size > 1.5) {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.size * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(200, 180, 255, ${star.opacity * 0.15})`;
          ctx.fill();
        }
      });

      // Draw shooting stars
      shootingStars = shootingStars.filter((s) => {
        s.life++;
        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;
        s.opacity = 1 - s.life / s.maxLife;

        if (s.opacity <= 0) return false;

        const tailX = s.x - Math.cos(s.angle) * s.length;
        const tailY = s.y - Math.sin(s.angle) * s.length;

        const gradient = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
        gradient.addColorStop(0, `rgba(255, 255, 255, ${s.opacity})`);
        gradient.addColorStop(1, `rgba(255, 255, 255, 0)`);

        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        return true;
      });

      requestAnimationFrame(animateStars);
    }

    animateStars();
  }

  // ─── 2. FLOATING HEARTS ────────────────────────
  function initFloatingHearts() {
    const canvas = document.getElementById('heartsCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let hearts = [];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const heartColors = [
      'rgba(255, 107, 157, 0.6)',
      'rgba(228, 67, 147, 0.5)',
      'rgba(196, 69, 105, 0.4)',
      'rgba(168, 85, 247, 0.4)',
      'rgba(251, 113, 133, 0.5)',
      'rgba(255, 182, 193, 0.5)',
    ];

    function createHeart() {
      return {
        x: Math.random() * canvas.width,
        y: canvas.height + 30,
        size: Math.random() * 16 + 8,
        speed: Math.random() * 1.2 + 0.4,
        drift: Math.random() * 1 - 0.5,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: Math.random() * 0.03 + 0.01,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        opacity: Math.random() * 0.4 + 0.2,
        color: heartColors[Math.floor(Math.random() * heartColors.length)],
      };
    }

    for (let i = 0; i < CONFIG.heartParticleCount; i++) {
      const h = createHeart();
      h.y = Math.random() * canvas.height;
      hearts.push(h);
    }

    function drawHeart(ctx, x, y, size, rotation) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.beginPath();
      const topY = -size * 0.4;
      ctx.moveTo(0, size * 0.4);
      ctx.bezierCurveTo(-size, topY - size * 0.2, -size * 0.5, -size, 0, topY);
      ctx.bezierCurveTo(size * 0.5, -size, size, topY - size * 0.2, 0, size * 0.4);
      ctx.closePath();
      ctx.restore();
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      hearts.forEach((h, i) => {
        h.y -= h.speed;
        h.wobble += h.wobbleSpeed;
        h.x += Math.sin(h.wobble) * 0.8 + h.drift;
        h.rotation += h.rotationSpeed;

        if (h.y < -30) {
          hearts[i] = createHeart();
        }

        ctx.globalAlpha = h.opacity;
        ctx.fillStyle = h.color;
        drawHeart(ctx, h.x, h.y, h.size, h.rotation);
        ctx.fill();
      });

      ctx.globalAlpha = 1;
      requestAnimationFrame(animate);
    }

    animate();
  }

  // ─── 3. SCROLL ANIMATIONS (Intersection Observer) ──
  function initScrollAnimations() {
    const elements = document.querySelectorAll('[data-animate]');
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.dataset.delay || 0;
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, parseInt(delay));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  // ─── 4. COUNTDOWN TIMER ────────────────────────
  function initCountdown() {
    function update() {
      const now = new Date();
      const diff = now - CONFIG.relationshipStart;

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      animateNumber('count-days', days);
      animateNumber('count-hours', hours);
      animateNumber('count-minutes', minutes);
      animateNumber('count-seconds', seconds);
    }

    function animateNumber(id, value) {
      const el = document.getElementById(id);
      if (!el) return;
      const current = parseInt(el.textContent) || 0;
      if (current !== value) {
        el.textContent = value.toLocaleString();
        el.style.transform = 'scale(1.1)';
        setTimeout(() => (el.style.transform = 'scale(1)'), 200);
      }
    }

    update();
    setInterval(update, 1000);
  }

  // ─── 5. WISHES CAROUSEL ───────────────────────
  function initWishesCarousel() {
    const track = document.getElementById('wishes-track');
    const prevBtn = document.getElementById('wish-prev');
    const nextBtn = document.getElementById('wish-next');
    const dotsContainer = document.getElementById('wish-dots');

    if (!track || !prevBtn || !nextBtn || !dotsContainer) return;

    const cards = track.querySelectorAll('.wish-card');
    let currentIndex = 0;
    const total = cards.length;

    // Create dots
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('div');
      dot.classList.add('dot');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    }

    function goTo(index) {
      currentIndex = index;
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      updateDots();
    }

    function updateDots() {
      dotsContainer.querySelectorAll('.dot').forEach((d, i) => {
        d.classList.toggle('active', i === currentIndex);
      });
    }

    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + total) % total;
      goTo(currentIndex);
    });

    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % total;
      goTo(currentIndex);
    });

    // Auto-slide
    let autoSlide = setInterval(() => {
      currentIndex = (currentIndex + 1) % total;
      goTo(currentIndex);
    }, 5000);

    // Pause on hover
    track.addEventListener('mouseenter', () => clearInterval(autoSlide));
    track.addEventListener('mouseleave', () => {
      autoSlide = setInterval(() => {
        currentIndex = (currentIndex + 1) % total;
        goTo(currentIndex);
      }, 5000);
    });

    // Touch/Swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          currentIndex = (currentIndex + 1) % total;
        } else {
          currentIndex = (currentIndex - 1 + total) % total;
        }
        goTo(currentIndex);
      }
    }, { passive: true });
  }

  // ─── 6. CAKE INTERACTION + CONFETTI ────────────
  function initCakeInteraction() {
    const blowBtn = document.getElementById('blow-btn');
    const cakeMessage = document.getElementById('cake-message');
    const flames = document.querySelectorAll('.flame');

    if (!blowBtn) return;

    blowBtn.addEventListener('click', () => {
      // Blow out each candle with stagger
      flames.forEach((flame, i) => {
        setTimeout(() => {
          flame.classList.add('blown');
        }, i * 200);
      });

      // Show message after all candles out
      setTimeout(() => {
        blowBtn.classList.add('hidden');
        if (cakeMessage) cakeMessage.classList.add('show');
        launchConfetti();
      }, flames.length * 200 + 300);
    });
  }

  function launchConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const confetti = [];
    const colors = [
      '#ff6b9d', '#fbbf24', '#a855f7', '#fb7185',
      '#34d399', '#60a5fa', '#f472b6', '#c084fc',
      '#fde68a', '#ff80b3', '#38bdf8', '#4ade80',
    ];

    for (let i = 0; i < CONFIG.confettiCount; i++) {
      confetti.push({
        x: canvas.width / 2 + (Math.random() - 0.5) * 200,
        y: canvas.height / 2,
        vx: (Math.random() - 0.5) * 12,
        vy: Math.random() * -16 - 4,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        gravity: 0.25,
        opacity: 1,
        shape: Math.random() > 0.5 ? 'rect' : 'circle',
      });
    }

    let frame = 0;
    const maxFrames = 300;

    function animate() {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      confetti.forEach((c) => {
        c.x += c.vx;
        c.y += c.vy;
        c.vy += c.gravity;
        c.vx *= 0.99;
        c.rotation += c.rotationSpeed;
        c.opacity = Math.max(0, 1 - frame / maxFrames);

        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate((c.rotation * Math.PI) / 180);
        ctx.globalAlpha = c.opacity;
        ctx.fillStyle = c.color;

        if (c.shape === 'rect') {
          ctx.fillRect(-c.size / 2, -c.size / 2, c.size, c.size * 0.6);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, c.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      });

      if (frame < maxFrames) {
        requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }

    animate();

    // Second burst after a short delay
    setTimeout(() => {
      frame = 0;
      for (let i = 0; i < confetti.length; i++) {
        confetti[i].x = Math.random() * canvas.width;
        confetti[i].y = -20;
        confetti[i].vx = (Math.random() - 0.5) * 4;
        confetti[i].vy = Math.random() * 3 + 2;
        confetti[i].opacity = 1;
        confetti[i].gravity = 0.1;
      }
      animate();
    }, 1500);
  }

  // ─── 7. DO YOU LOVE ME? — The Cutest Interaction Ever 💘 ──
  function initDoYouLoveMe() {
    const yesBtn = document.getElementById('loveme-yes');
    const noBtn = document.getElementById('loveme-no');
    const card = document.getElementById('loveme-card');
    const celebration = document.getElementById('loveme-celebration');
    const hint = document.getElementById('loveme-hint');
    const celebHearts = document.getElementById('celebration-hearts');

    if (!yesBtn || !noBtn) return;

    // Funny hints when they try to tap No
    const noHints = [
      "Haha, nice try! You can\'t click No! 😜",
      "The No button is scared of you! 🏃",
      "Nope! No escaping my love! 💕",
      "That button has trust issues now 😂",
      "It ran away! Just like my heart ran to you 💗",
      "No is not an option, baby! 🚫",
      "Even the button knows the answer! 😏",
      "Stop chasing it! Just say YES! 🥰",
      "The No button filed a restraining order 😂",
      "It\'s playing hide and seek with you! 🙈",
      "You\'ll never catch it! Give up and say Yes! 💖",
      "This button has more moves than a dancer! 💃",
    ];

    let hintIndex = 0;
    let noAttempts = 0;
    let isRunaway = false;

    // ─── NO BUTTON: Dodge on hover (desktop) & touch (mobile) ───
    function moveNoButton() {
      noAttempts++;
      isRunaway = true;
      noBtn.classList.add('runaway');

      const btnW = noBtn.offsetWidth;
      const btnH = noBtn.offsetHeight;
      const padding = 20;

      // Random position anywhere on screen
      const maxX = window.innerWidth - btnW - padding;
      const maxY = window.innerHeight - btnH - padding;
      const newX = Math.max(padding, Math.random() * maxX);
      const newY = Math.max(padding, Math.random() * maxY);

      noBtn.style.left = newX + 'px';
      noBtn.style.top = newY + 'px';

      // Show funny hint
      if (hint) {
        hint.textContent = noHints[hintIndex % noHints.length];
        hintIndex++;
      }

      // Make Yes button grow bigger with each attempt
      const scale = Math.min(1 + noAttempts * 0.06, 1.5);
      yesBtn.style.transform = `scale(${scale})`;

      // Make No button shrink
      const noScale = Math.max(1 - noAttempts * 0.04, 0.5);
      noBtn.style.transform = `scale(${noScale})`;
    }

    // Desktop: dodge on mouseover
    noBtn.addEventListener('mouseenter', (e) => {
      e.preventDefault();
      moveNoButton();
    });

    // Mobile: dodge on touchstart
    noBtn.addEventListener('touchstart', (e) => {
      e.preventDefault();
      moveNoButton();
    }, { passive: false });

    // Prevent click on No entirely
    noBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      moveNoButton();
    });

    // ─── YES BUTTON: Trigger the cutest celebration ever ───
    yesBtn.addEventListener('click', () => {
      // Hide the question card
      card.classList.add('hidden');

      // Remove runaway No button
      if (isRunaway) {
        noBtn.style.display = 'none';
      }

      // Show celebration after a brief pause
      setTimeout(() => {
        celebration.classList.add('show');

        // Spawn floating hearts in the celebration area
        spawnCelebrationHearts();

        // Launch love explosion on canvas
        launchLoveExplosion();

        // Also launch confetti!
        launchConfetti();
      }, 400);
    });

    // ─── Spawn cute floating hearts ───
    function spawnCelebrationHearts() {
      if (!celebHearts) return;

      const heartEmojis = ['💖', '💗', '💕', '💝', '❤️', '🥰', '😍', '💘', '✨', '🌟', '🦋', '🌹'];
      const totalHearts = 40;

      for (let i = 0; i < totalHearts; i++) {
        setTimeout(() => {
          const heart = document.createElement('div');
          heart.classList.add('float-heart');
          heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
          heart.style.left = Math.random() * 100 + '%';
          heart.style.bottom = '-20px';
          heart.style.fontSize = (Math.random() * 1.5 + 0.8) + 'rem';
          heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
          heart.style.animationDelay = '0s';
          celebHearts.appendChild(heart);

          // Remove after animation
          setTimeout(() => heart.remove(), 5000);
        }, i * 120);
      }

      // Keep spawning hearts periodically
      setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('float-heart');
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.bottom = '-20px';
        heart.style.fontSize = (Math.random() * 1.5 + 0.8) + 'rem';
        heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
        celebHearts.appendChild(heart);
        setTimeout(() => heart.remove(), 5000);
      }, 500);
    }

    // ─── Canvas-based love explosion ───
    function launchLoveExplosion() {
      const canvas = document.getElementById('loveExplosionCanvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const particles = [];
      const heartEmojis = ['💖', '💗', '💕', '💝', '❤️', '🥰', '😍', '💘', '✨', '⭐'];

      // Create burst particles from center
      for (let i = 0; i < 80; i++) {
        const angle = (Math.PI * 2 * i) / 80;
        const speed = Math.random() * 8 + 3;
        particles.push({
          x: canvas.width / 2,
          y: canvas.height / 2,
          vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 3,
          vy: Math.sin(angle) * speed + (Math.random() - 0.5) * 3,
          emoji: heartEmojis[Math.floor(Math.random() * heartEmojis.length)],
          size: Math.random() * 24 + 14,
          rotation: Math.random() * 360,
          rotationSpeed: (Math.random() - 0.5) * 8,
          gravity: 0.08,
          opacity: 1,
          life: 0,
          maxLife: Math.random() * 120 + 80,
        });
      }

      let frame = 0;
      const maxFrames = 200;

      function animate() {
        frame++;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((p) => {
          p.life++;
          p.x += p.vx;
          p.y += p.vy;
          p.vy += p.gravity;
          p.vx *= 0.99;
          p.rotation += p.rotationSpeed;
          p.opacity = Math.max(0, 1 - p.life / p.maxLife);

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.globalAlpha = p.opacity;
          ctx.font = `${p.size}px serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(p.emoji, 0, 0);
          ctx.restore();
        });

        if (frame < maxFrames) {
          requestAnimationFrame(animate);
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      }

      animate();
    }
  }

  // ─── 8. SIDE NAVIGATION ──────────────────────
  function initSideNav() {
    const sections = document.querySelectorAll('.section');
    const navDots = document.querySelectorAll('.nav-dot');

    if (!sections.length || !navDots.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navDots.forEach((dot) => {
              dot.classList.toggle('active', dot.dataset.section === id);
            });
          }
        });
      },
      { threshold: 0.4 }
    );

    sections.forEach((section) => observer.observe(section));

    // Smooth scroll on click
    navDots.forEach((dot) => {
      dot.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.getElementById(dot.dataset.section);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  // ─── 9. CURSOR TRAIL ─────────────────────────
  function initCursorTrail() {
    const trail = document.getElementById('cursor-trail');
    if (!trail || !window.matchMedia('(hover: hover)').matches) return;

    let mouseX = 0, mouseY = 0;
    let trailX = 0, trailY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      trail.style.opacity = '1';
    });

    document.addEventListener('mouseleave', () => {
      trail.style.opacity = '0';
    });

    function animate() {
      trailX += (mouseX - trailX) * 0.15;
      trailY += (mouseY - trailY) * 0.15;
      trail.style.transform = `translate(${trailX - 10}px, ${trailY - 10}px)`;
      requestAnimationFrame(animate);
    }

    animate();

    // Create micro heart particles on click
    document.addEventListener('click', (e) => {
      for (let i = 0; i < 5; i++) {
        createClickHeart(e.clientX, e.clientY);
      }
    });

    function createClickHeart(x, y) {
      const heart = document.createElement('div');
      heart.textContent = '💖';
      heart.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        font-size: ${Math.random() * 14 + 10}px;
        pointer-events: none;
        z-index: 99997;
        animation: clickHeartFloat ${Math.random() * 1 + 0.8}s ease-out forwards;
        transform: translate(-50%, -50%);
      `;
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 2000);
    }

    // Inject keyframe
    if (!document.getElementById('click-heart-style')) {
      const style = document.createElement('style');
      style.id = 'click-heart-style';
      style.textContent = `
        @keyframes clickHeartFloat {
          0% { opacity: 1; transform: translate(-50%, -50%) scale(0.5); }
          100% { 
            opacity: 0; 
            transform: translate(
              calc(-50% + ${() => (Math.random() - 0.5) * 60}px), 
              calc(-50% - 60px)
            ) scale(1.2); 
          }
        }
      `;
      document.head.appendChild(style);
    }
  }

  // ─── 10. MUSIC TOGGLE ────────────────────────
  function initMusicToggle() {
    const btn = document.getElementById('music-toggle');
    const iconOn = document.getElementById('music-icon-on');
    const iconOff = document.getElementById('music-icon-off');

    if (!btn) return;

    let isPlaying = false;
    let audioCtx, oscillator, gainNode;

    // Simple ambient tone generator (no external files needed)
    function createAmbientMusic() {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      
      // Create a gentle ambient pad
      function createOscillator(freq, type, vol) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        gain.gain.setValueAtTime(vol, audioCtx.currentTime);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        return { osc, gain };
      }

      const oscs = [
        createOscillator(220, 'sine', 0.03),
        createOscillator(277.18, 'sine', 0.02),
        createOscillator(329.63, 'sine', 0.015),
        createOscillator(440, 'sine', 0.01),
      ];

      oscs.forEach(({ osc }) => osc.start());

      // Gentle frequency modulation for dreamlike quality
      let time = 0;
      function modulate() {
        if (!isPlaying) return;
        time += 0.01;
        oscs[0].osc.frequency.setValueAtTime(220 + Math.sin(time * 0.3) * 5, audioCtx.currentTime);
        oscs[1].osc.frequency.setValueAtTime(277.18 + Math.sin(time * 0.2) * 3, audioCtx.currentTime);
        requestAnimationFrame(modulate);
      }
      modulate();

      return oscs;
    }

    let oscs = null;

    btn.addEventListener('click', () => {
      isPlaying = !isPlaying;
      
      if (isPlaying) {
        oscs = createAmbientMusic();
        iconOn.style.display = 'block';
        iconOff.style.display = 'none';
      } else {
        if (oscs) {
          oscs.forEach(({ osc, gain }) => {
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);
            setTimeout(() => osc.stop(), 500);
          });
        }
        if (audioCtx) audioCtx.close();
        iconOn.style.display = 'none';
        iconOff.style.display = 'block';
      }
    });
  }

  // ─── 11. PARALLAX EFFECTS ────────────────────
  function initParallax() {
    const hero = document.querySelector('.hero-content');
    
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      
      // Parallax on hero text
      if (hero) {
        const opacity = Math.max(0, 1 - scrollY / 600);
        const translateY = scrollY * 0.3;
        hero.style.transform = `translateY(${translateY}px)`;
        hero.style.opacity = opacity;
      }
    }, { passive: true });

    // Mouse parallax on hero
    if (hero && window.matchMedia('(hover: hover)').matches) {
      document.addEventListener('mousemove', (e) => {
        const scrollY = window.scrollY;
        if (scrollY > 500) return;

        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;

        const sparkles = document.querySelector('.sparkle-container');
        if (sparkles) {
          sparkles.style.transform = `translate(${x * 1.5}px, ${y * 1.5}px)`;
        }
      });
    }
  }

  // ─── 12. TYPEWRITER EFFECT FOR HERO ──────────
  function initTypewriter() {
    const tagline = document.querySelector('.hero-tagline');
    if (!tagline) return;

    const originalText = tagline.textContent;
    tagline.textContent = '';
    tagline.style.opacity = '1';

    let charIndex = 0;

    // Wait for initial animations
    setTimeout(() => {
      function type() {
        if (charIndex < originalText.length) {
          tagline.textContent += originalText.charAt(charIndex);
          charIndex++;
          setTimeout(type, 50);
        }
      }
      type();
    }, 1800);
  }

  // ─── UTILITY: Smooth scrolling for CTA ────────
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  });

})();

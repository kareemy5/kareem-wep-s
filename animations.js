// ============================================
// تأثيرات وحركات إضافية
// ============================================

class Animations {
  static init() {
    this.setupScrollAnimations();
    this.setupParticles();
    this.setupHoverEffects();
  }

  // تأثيرات الحركة عند التمرير
  static setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1
    });

    document.querySelectorAll('.card, .product-item, .listing-item, .dealer-card').forEach(el => {
      observer.observe(el);
    });
  }

  // إنشاء جزيئات عائمة
  static setupParticles() {
    const container = document.querySelector('.hero');
    if (!container) return;

    for (let i = 0; i < 5; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.cssText = `
        position: absolute;
        width: ${Math.random() * 100 + 50}px;
        height: ${Math.random() * 100 + 50}px;
        background: rgba(227, 30, 36, ${Math.random() * 0.1 + 0.05});
        border-radius: 50%;
        animation: float ${Math.random() * 10 + 10}s infinite ease-in-out;
        animation-delay: ${i * 2}s;
        pointer-events: none;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
      `;
      container.appendChild(particle);
    }
  }

  // تأثيرات التحويم
  static setupHoverEffects() {
    document.addEventListener('mousemove', (e) => {
      const cards = document.querySelectorAll('.card');
      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const distance = Math.sqrt(x * x + y * y);
        const maxDistance = Math.sqrt(rect.width * rect.width + rect.height * rect.height) / 2;

        if (distance < maxDistance + 100) {
          card.style.boxShadow = `
            0 ${(maxDistance - distance) / 10}px ${(maxDistance - distance) / 5}px 
            rgba(227, 30, 36, ${(maxDistance - distance) / maxDistance * 0.3})
          `;
        }
      });
    });
  }

  // تأثير الموجة
  static createWaveEffect(element) {
    element.addEventListener('click', (e) => {
      const ripple = document.createElement('span');
      const rect = element.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: rgba(255, 255, 255, 0.5);
        border-radius: 50%;
        transform: translate(${x}px, ${y}px);
        pointer-events: none;
        animation: ripple 0.6s ease-out;
      `;

      element.style.position = 'relative';
      element.style.overflow = 'hidden';
      element.appendChild(ripple);

      setTimeout(() => ripple.remove(), 600);
    });
  }

  // تأثير الكتابة
  static typeWriter(element, text, speed = 50) {
    let index = 0;
    element.textContent = '';

    const type = () => {
      if (index < text.length) {
        element.textContent += text.charAt(index);
        index++;
        setTimeout(type, speed);
      }
    };

    type();
  }

  // تأثير الاهتزاز
  static shake(element, duration = 500) {
    const originalTransform = element.style.transform;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = elapsed / duration;

      if (progress < 1) {
        const angle = Math.random() * 10 - 5;
        element.style.transform = `rotate(${angle}deg)`;
        requestAnimationFrame(animate);
      } else {
        element.style.transform = originalTransform;
      }
    };

    animate();
  }

  // تأثير الومضة
  static pulse(element, duration = 1000) {
    const startTime = Date.now();
    const originalOpacity = element.style.opacity || 1;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = (elapsed % duration) / duration;
      const opacity = originalOpacity * (0.5 + Math.sin(progress * Math.PI * 2) * 0.5);
      element.style.opacity = opacity;

      if (elapsed < duration * 3) {
        requestAnimationFrame(animate);
      } else {
        element.style.opacity = originalOpacity;
      }
    };

    animate();
  }

  // تأثير التكبير
  static zoom(element, scale = 1.1, duration = 300) {
    const startTime = Date.now();
    const originalTransform = element.style.transform;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const currentScale = 1 + (scale - 1) * progress;
      element.style.transform = `scale(${currentScale})`;

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        element.style.transform = originalTransform;
      }
    };

    animate();
  }

  // تأثير الانزلاق
  static slideIn(element, direction = 'left', duration = 500) {
    const startTime = Date.now();
    const originalTransform = element.style.transform;
    const distance = 100;

    const startTransform = direction === 'left' 
      ? `translateX(-${distance}px)` 
      : `translateX(${distance}px)`;

    element.style.transform = startTransform;
    element.style.opacity = 0;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = progress < 0.5 
        ? 2 * progress * progress 
        : -1 + (4 - 2 * progress) * progress;

      element.style.opacity = easeProgress;
      element.style.transform = `translateX(${(1 - easeProgress) * (direction === 'left' ? -distance : distance)}px)`;

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        element.style.transform = originalTransform;
        element.style.opacity = 1;
      }
    };

    animate();
  }

  // تأثير الدوران
  static rotate(element, duration = 1000) {
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const rotation = (elapsed / duration) * 360;
      element.style.transform = `rotate(${rotation}deg)`;

      if (elapsed < duration) {
        requestAnimationFrame(animate);
      }
    };

    animate();
  }

  // تأثير الألوان
  static colorTransition(element, fromColor, toColor, duration = 1000) {
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // تحويل الألوان من hex إلى RGB
      const from = this.hexToRgb(fromColor);
      const to = this.hexToRgb(toColor);

      const r = Math.round(from.r + (to.r - from.r) * progress);
      const g = Math.round(from.g + (to.g - from.g) * progress);
      const b = Math.round(from.b + (to.b - from.b) * progress);

      element.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    animate();
  }

  // تحويل hex إلى RGB
  static hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : { r: 0, g: 0, b: 0 };
  }

  // تأثير الاهتزاز الناعم
  static gentleShake(element) {
    const keyframes = [
      { transform: 'translateX(0)' },
      { transform: 'translateX(-5px)' },
      { transform: 'translateX(5px)' },
      { transform: 'translateX(-5px)' },
      { transform: 'translateX(0)' }
    ];

    element.animate(keyframes, {
      duration: 300,
      easing: 'ease-in-out'
    });
  }

  // تأثير الانفجار
  static burst(element) {
    const particles = [];
    for (let i = 0; i < 8; i++) {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: fixed;
        width: 10px;
        height: 10px;
        background: var(--primary-color);
        border-radius: 50%;
        pointer-events: none;
        left: ${element.getBoundingClientRect().left + element.offsetWidth / 2}px;
        top: ${element.getBoundingClientRect().top + element.offsetHeight / 2}px;
        z-index: 10000;
      `;
      document.body.appendChild(particle);

      const angle = (i / 8) * Math.PI * 2;
      const velocity = 5;
      const vx = Math.cos(angle) * velocity;
      const vy = Math.sin(angle) * velocity;

      let x = 0, y = 0;
      const animate = () => {
        x += vx;
        y += vy;
        particle.style.left = (parseFloat(particle.style.left) + vx) + 'px';
        particle.style.top = (parseFloat(particle.style.top) + vy) + 'px';
        particle.style.opacity = 1 - (x / 100);

        if (x < 100) {
          requestAnimationFrame(animate);
        } else {
          particle.remove();
        }
      };

      animate();
    }
  }
}

// تهيئة التأثيرات عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
  Animations.init();
});

// إضافة أنماط CSS للرسوم المتحركة
const style = document.createElement('style');
style.textContent = `
  @keyframes ripple {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }

  @keyframes float {
    0%, 100% {
      transform: translateY(0px) translateX(0px);
    }
    25% {
      transform: translateY(-20px) translateX(10px);
    }
    50% {
      transform: translateY(-40px) translateX(-10px);
    }
    75% {
      transform: translateY(-20px) translateX(10px);
    }
  }

  .particle {
    z-index: 0;
  }
`;
document.head.appendChild(style);

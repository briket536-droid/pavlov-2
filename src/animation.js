import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Стартовый пайплайн:
// 1. Ждём полной загрузки страницы (window.load).
// 2. Ждём подгрузки шрифтов (document.fonts.ready) — иначе Inter догружается
//    уже во время анимации и вызывает layout shift, из-за чего меню «дёргается»
//    вместо плавного проявления.
// 3. Двойной requestAnimationFrame — гарантирует, что браузер уже отрисовал
//    первый видимый кадр body (opacity: 1) до старта GSAP-таймлайнов.
// Только после этого вешаем .loaded и запускаем стартовые анимации (nav + hero).
const startupCallbacks = [];

function onStartup(fn) {
    startupCallbacks.push(fn);
}

function runStartup() {
    const fontsReady = (document.fonts && document.fonts.ready)
        ? document.fonts.ready
        : Promise.resolve();

    fontsReady.then(() => {
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                document.body.classList.add('loaded');
                startupCallbacks.forEach(fn => fn());
            });
        });
    });
}

if (document.readyState === 'complete') {
    runStartup();
} else {
    window.addEventListener('load', runStartup);
}

// ============================================================
// СЕКЦИЯ 0 — НАВИГАЦИОННОЕ МЕНЮ
// ============================================================
// Запускаем nav-анимации ПОСЛЕ появления body (класс .loaded),
// иначе они успевают отыграть, пока body ещё невидим (opacity: 0),
// и пользователь видит уже готовое меню без анимации.
function playNavAnimations() {
    gsap.fromTo(".anim-nav-logo",
        { autoAlpha: 0, filter: "blur(12px)", x: -20 },
        { autoAlpha: 1, filter: "blur(0px)", x: 0, duration: 1.0, ease: "power3.out", delay: 0.1 }
    );

    gsap.fromTo(".anim-nav-badge",
        { autoAlpha: 0, scale: 0.8 },
        { autoAlpha: 1, scale: 1, duration: 0.6, ease: "back.out(1.7)", delay: 0.4 }
    );

    gsap.fromTo(".anim-nav-link",
        { autoAlpha: 0, y: -10 },
        { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.7, ease: "power2.out", delay: 0.6 }
    );

    gsap.fromTo(".anim-nav-cta",
        { autoAlpha: 0, x: 20 },
        { autoAlpha: 1, x: 0, duration: 0.8, ease: "power3.out", delay: 1.0 }
    );
}

onStartup(playNavAnimations);

// ============================================================
// СЕКЦИЯ 1 — HERO
// ============================================================
// Запускаем hero-анимации ПОСЛЕ появления body (класс .loaded),
// чтобы они не отыгрывали пока body скрыт (opacity: 0).
function playHeroAnimations() {
    gsap.from(".anim-hero-title", {
        scale: 1.3, filter: "blur(20px)", opacity: 0,
        duration: 1.2, ease: "expo.out", delay: 0.2
    });
    gsap.from(".anim-hero-text", {
        filter: "blur(15px)", opacity: 0, y: 10,
        duration: 1.5, ease: "expo.out", delay: 0.5
    });
    gsap.from(".anim-hero-buttons", {
        y: 30, opacity: 0, duration: 1, ease: "power2.out", delay: 0.8
    });
    gsap.from(".anim-hero-img", {
        scale: 1.5, filter: "blur(20px)", opacity: 0,
        duration: 2, ease: "expo.out", delay: 0.4
    });
    gsap.from(".anim-hero-testimonial", {
        y: 20, opacity: 0, duration: 1, ease: "power2.out", delay: 1.5
    });
}

onStartup(playHeroAnimations);

// ============================================================
// СЕКЦИЯ 2 — ПРЕОДОЛЕНИЕ БАРЬЕРОВ
// ============================================================
gsap.from(".anim-sec2-title", {
    scrollTrigger: { trigger: ".anim-sec2-title", start: "top 95%", toggleActions: "play none none reverse" },
    filter: "blur(15px)", scale: 0.95, opacity: 0, duration: 1.4, ease: "power3.out"
});
gsap.from(".anim-sec2-subtitle", {
    scrollTrigger: { trigger: ".anim-sec2-subtitle", start: "top 95%", toggleActions: "play none none reverse" },
    filter: "blur(8px)", y: 20, opacity: 0, duration: 1.2, ease: "power2.out"
});
gsap.from(".anim-sec2-card-1", {
    scrollTrigger: { trigger: ".anim-sec2-card-1", start: "top 95%", toggleActions: "play none none reverse" },
    x: -80, opacity: 0, duration: 1.0, ease: "power3.out", delay: 0.1
});
gsap.from(".anim-sec2-card-2", {
    scrollTrigger: { trigger: ".anim-sec2-card-2", start: "top 95%", toggleActions: "play none none reverse" },
    y: 80, opacity: 0, duration: 1.0, ease: "power3.out", delay: 0.3
});
gsap.from(".anim-sec2-card-3", {
    scrollTrigger: { trigger: ".anim-sec2-card-3", start: "top 95%", toggleActions: "play none none reverse" },
    x: 80, opacity: 0, duration: 1.0, ease: "power3.out", delay: 0.5
});

// ============================================================
// СЕКЦИЯ 3 — МЕТОДИКА
// ============================================================
gsap.from(".anim-sec3-graphic", {
    scrollTrigger: { trigger: ".anim-sec3-graphic", start: "top 95%", toggleActions: "play none none reverse" },
    y: 40, opacity: 0, duration: 1.2, ease: "power3.out"
});
gsap.from(".anim-sec3-text-block", {
    scrollTrigger: { trigger: ".anim-sec3-text-block", start: "top 95%", toggleActions: "play none none reverse" },
    filter: "blur(10px)", y: 20, opacity: 0, duration: 1.0, ease: "power2.out", delay: 0.2
});
gsap.from(".anim-sec3-title", {
    scrollTrigger: { trigger: ".anim-sec3-title", start: "top 95%", toggleActions: "play none none reverse" },
    filter: "blur(10px)", y: 20, opacity: 0, duration: 1.0, ease: "power2.out", delay: 0.3
});
gsap.from(".anim-sec3-text", {
    scrollTrigger: { trigger: ".anim-sec3-text", start: "top 95%", toggleActions: "play none none reverse" },
    y: 15, opacity: 0, duration: 1.0, ease: "power2.out", delay: 0.4
});
gsap.from(".anim-sec3-list-1", {
    scrollTrigger: { trigger: ".anim-sec3-list-1", start: "top 95%", toggleActions: "play none none reverse" },
    x: 20, opacity: 0, duration: 0.8, ease: "power2.out", delay: 0.6
});
gsap.from(".anim-sec3-list-2", {
    scrollTrigger: { trigger: ".anim-sec3-list-2", start: "top 95%", toggleActions: "play none none reverse" },
    x: 20, opacity: 0, duration: 0.8, ease: "power2.out", delay: 0.8
});
gsap.from(".anim-sec3-list-3", {
    scrollTrigger: { trigger: ".anim-sec3-list-3", start: "top 95%", toggleActions: "play none none reverse" },
    x: 20, opacity: 0, duration: 0.8, ease: "power2.out", delay: 1.0
});

// ============================================================
// СЕКЦИЯ 4 — ПРЕПОДАВАТЕЛИ
// ============================================================
gsap.from(".anim-sec4-title", {
    scrollTrigger: { trigger: ".anim-sec4-title", start: "top 95%", toggleActions: "play none none reverse" },
    y: 40, filter: "blur(12px)", opacity: 0, duration: 1.2, ease: "power3.out"
});
gsap.from(".anim-sec4-img-1", {
    scrollTrigger: { trigger: ".anim-sec4-img-1", start: "top 95%", toggleActions: "play none none reverse" },
    y: 60, opacity: 0, duration: 1.0, ease: "power3.out", delay: 0.2
});
gsap.from(".anim-sec4-name-1", {
    scrollTrigger: { trigger: ".anim-sec4-name-1", start: "top 95%", toggleActions: "play none none reverse" },
    scale: 0.9, opacity: 0, duration: 0.6, ease: "back.out(1.5)", delay: 0.5
});
gsap.from(".anim-sec4-exp-1", {
    scrollTrigger: { trigger: ".anim-sec4-exp-1", start: "top 95%", toggleActions: "play none none reverse" },
    x: -20, opacity: 0, duration: 0.6, ease: "power2.out", delay: 0.7
});
gsap.from(".anim-sec4-desc-1", {
    scrollTrigger: { trigger: ".anim-sec4-desc-1", start: "top 95%", toggleActions: "play none none reverse" },
    y: 15, opacity: 0, duration: 0.8, ease: "power2.out", delay: 0.9
});
gsap.from(".anim-sec4-img-2", {
    scrollTrigger: { trigger: ".anim-sec4-img-2", start: "top 95%", toggleActions: "play none none reverse" },
    x: -40, opacity: 0, duration: 1.0, ease: "power3.out", delay: 0.4
});
gsap.from(".anim-sec4-name-2", {
    scrollTrigger: { trigger: ".anim-sec4-name-2", start: "top 95%", toggleActions: "play none none reverse" },
    scale: 0.9, opacity: 0, duration: 0.6, ease: "back.out(1.5)", delay: 0.7
});
gsap.from(".anim-sec4-exp-2", {
    scrollTrigger: { trigger: ".anim-sec4-exp-2", start: "top 95%", toggleActions: "play none none reverse" },
    x: -20, opacity: 0, duration: 0.6, ease: "power2.out", delay: 0.9
});
gsap.from(".anim-sec4-desc-2", {
    scrollTrigger: { trigger: ".anim-sec4-desc-2", start: "top 95%", toggleActions: "play none none reverse" },
    y: 15, opacity: 0, duration: 0.8, ease: "power2.out", delay: 1.1
});
gsap.from(".anim-sec4-img-3", {
    scrollTrigger: { trigger: ".anim-sec4-img-3", start: "top 95%", toggleActions: "play none none reverse" },
    x: 40, opacity: 0, duration: 1.0, ease: "power3.out", delay: 0.6
});
gsap.from(".anim-sec4-name-3", {
    scrollTrigger: { trigger: ".anim-sec4-name-3", start: "top 95%", toggleActions: "play none none reverse" },
    scale: 0.9, opacity: 0, duration: 0.6, ease: "back.out(1.5)", delay: 0.9
});
gsap.from(".anim-sec4-exp-3", {
    scrollTrigger: { trigger: ".anim-sec4-exp-3", start: "top 95%", toggleActions: "play none none reverse" },
    x: -20, opacity: 0, duration: 0.6, ease: "power2.out", delay: 1.1
});
gsap.from(".anim-sec4-desc-3", {
    scrollTrigger: { trigger: ".anim-sec4-desc-3", start: "top 95%", toggleActions: "play none none reverse" },
    y: 15, opacity: 0, duration: 0.8, ease: "power2.out", delay: 1.3
});

// ============================================================
// СЕКЦИЯ 5 — ОТЗЫВЫ
// ============================================================
gsap.from(".anim-sec5-title", {
    scrollTrigger: { trigger: ".anim-sec5-title", start: "top 95%", toggleActions: "play none none reverse" },
    y: 40, filter: "blur(12px)", opacity: 0, duration: 1.2, ease: "power3.out"
});
gsap.from(".anim-sec5-subtitle", {
    scrollTrigger: { trigger: ".anim-sec5-subtitle", start: "top 95%", toggleActions: "play none none reverse" },
    y: 20, opacity: 0, duration: 1.0, ease: "power2.out", delay: 0.2
});
gsap.from(".anim-sec5-card-1", {
    scrollTrigger: { trigger: ".anim-sec5-card-1", start: "top 95%", toggleActions: "play none none reverse" },
    x: -40, scale: 0.97, opacity: 0, duration: 0.8, ease: "power2.out", delay: 0.2
});
gsap.from(".anim-sec5-quote-1", {
    scrollTrigger: { trigger: ".anim-sec5-quote-1", start: "top 95%", toggleActions: "play none none reverse" },
    y: 15, opacity: 0, duration: 0.6, ease: "power2.out", delay: 0.35
});
gsap.from(".anim-sec5-card-2", {
    scrollTrigger: { trigger: ".anim-sec5-card-2", start: "top 95%", toggleActions: "play none none reverse" },
    x: 40, scale: 0.97, opacity: 0, duration: 0.8, ease: "power2.out", delay: 0.35
});
gsap.from(".anim-sec5-quote-2", {
    scrollTrigger: { trigger: ".anim-sec5-quote-2", start: "top 95%", toggleActions: "play none none reverse" },
    y: 15, opacity: 0, duration: 0.6, ease: "power2.out", delay: 0.5
});

// ============================================================
// СЕКЦИЯ 6 — ЦЕНЫ
// ============================================================
gsap.from(".anim-sec6-title", {
    scrollTrigger: { trigger: ".anim-sec6-title", start: "top 95%", toggleActions: "play none none reverse" },
    y: 40, filter: "blur(12px)", opacity: 0, duration: 1.2, ease: "power3.out"
});
gsap.from(".anim-sec6-subtitle", {
    scrollTrigger: { trigger: ".anim-sec6-subtitle", start: "top 95%", toggleActions: "play none none reverse" },
    y: 20, opacity: 0, duration: 1.0, ease: "power2.out", delay: 0.2
});
gsap.from(".anim-sec6-card-1", {
    scrollTrigger: { trigger: ".anim-sec6-card-1", start: "top 95%", toggleActions: "play none none reverse" },
    x: -60, opacity: 0, duration: 1.0, ease: "power3.out", delay: 0.4
});
gsap.from(".anim-sec6-btn-1", {
    scrollTrigger: { trigger: ".anim-sec6-btn-1", start: "top 95%", toggleActions: "play none none reverse" },
    y: 20, opacity: 0, duration: 0.6, ease: "power2.out", delay: 0.7
});
gsap.from(".anim-sec6-card-2", {
    scrollTrigger: { trigger: ".anim-sec6-card-2", start: "top 95%", toggleActions: "play none none reverse" },
    y: 60, opacity: 0, duration: 1.0, ease: "power3.out", delay: 0.6
});
gsap.from(".anim-sec6-btn-2", {
    scrollTrigger: { trigger: ".anim-sec6-btn-1", start: "top 95%", toggleActions: "play none none reverse" },
    y: 20, opacity: 0, duration: 0.6, ease: "power2.out", delay: 0.9
});
gsap.from(".anim-sec6-card-3", {
    scrollTrigger: { trigger: ".anim-sec6-card-3", start: "top 95%", toggleActions: "play none none reverse" },
    x: 60, opacity: 0, duration: 1.0, ease: "power3.out", delay: 0.8
});
gsap.from(".anim-sec6-btn-3", {
    scrollTrigger: { trigger: ".anim-sec6-btn-3", start: "top 95%", toggleActions: "play none none reverse" },
    y: 20, opacity: 0, duration: 0.6, ease: "power2.out", delay: 1.1
});

// ============================================================
// СЕКЦИЯ 7 — ЛОГИСТИКА
// ============================================================
gsap.from(".anim-sec7-title", {
    scrollTrigger: { trigger: ".anim-sec7-title", start: "top 95%", toggleActions: "play none none reverse" },
    y: 40, opacity: 0, duration: 1.0, ease: "power3.out"
});
gsap.from(".anim-sec7-text", {
    scrollTrigger: { trigger: ".anim-sec7-text", start: "top 95%", toggleActions: "play none none reverse" },
    x: 30, opacity: 0, duration: 1.0, ease: "power2.out", delay: 0.2
});
gsap.from(".anim-sec7-feature-1", {
    scrollTrigger: { trigger: ".anim-sec7-feature-1", start: "top 95%", toggleActions: "play none none reverse" },
    x: -30, opacity: 0, duration: 0.8, ease: "power2.out", delay: 0.4
});
gsap.from(".anim-sec7-feature-2", {
    scrollTrigger: { trigger: ".anim-sec7-feature-2", start: "top 95%", toggleActions: "play none none reverse" },
    y: 30, opacity: 0, duration: 0.8, ease: "power2.out", delay: 0.6
});
gsap.from(".anim-sec7-img", {
    scrollTrigger: { trigger: ".anim-sec7-img", start: "top 95%", toggleActions: "play none none reverse" },
    scale: 1.05, filter: "blur(10px)", opacity: 0, duration: 1.2, ease: "power2.out", delay: 0.3
});

// ============================================================
// СЕКЦИЯ 8 — CTA
// ============================================================
gsap.from(".anim-sec8-title", {
    scrollTrigger: { trigger: ".anim-sec8-title", start: "top 95%", toggleActions: "play none none reverse" },
    y: 40, filter: "blur(12px)", opacity: 0, duration: 1.2, ease: "power3.out"
});
gsap.from(".anim-sec8-subtitle", {
    scrollTrigger: { trigger: ".anim-sec8-subtitle", start: "top 95%", toggleActions: "play none none reverse" },
    x: 30, opacity: 0, duration: 1.0, ease: "power2.out", delay: 0.2
});
gsap.from(".anim-sec8-field-1", {
    scrollTrigger: { trigger: ".anim-sec8-field-1", start: "top 95%", toggleActions: "play none none reverse" },
    x: -30, opacity: 0, duration: 0.8, ease: "power2.out", delay: 0.4
});
gsap.from(".anim-sec8-field-2", {
    scrollTrigger: { trigger: ".anim-sec8-field-2", start: "top 95%", toggleActions: "play none none reverse" },
    y: 20, opacity: 0, duration: 0.8, ease: "power2.out", delay: 0.6
});
gsap.from(".anim-sec8-btn", {
    scrollTrigger: { trigger: ".anim-sec8-btn", start: "top 95%", toggleActions: "play none none reverse" },
    scale: 0.8, opacity: 0, duration: 0.8, ease: "back.out(1.7)", delay: 0.9
});

// ============================================================
// СЕКЦИЯ 9 — ФУТЕР
// ============================================================
gsap.from(".anim-footer-logo", {
    scrollTrigger: { trigger: ".anim-footer-logo", start: "top 95%", toggleActions: "play none none reverse" },
    y: -30, opacity: 0, duration: 0.8, ease: "power2.out"
});
gsap.from(".anim-footer-desc", {
    scrollTrigger: { trigger: ".anim-footer-desc", start: "top 95%", toggleActions: "play none none reverse" },
    x: -20, opacity: 0, duration: 0.8, ease: "power2.out", delay: 0.15
});
gsap.from(".anim-footer-address", {
    scrollTrigger: { trigger: ".anim-footer-address", start: "top 95%", toggleActions: "play none none reverse" },
    y: 20, opacity: 0, duration: 0.8, ease: "power2.out", delay: 0.3
});
gsap.from(".anim-footer-link-1", {
    scrollTrigger: { trigger: ".anim-footer-link-1", start: "top 95%", toggleActions: "play none none reverse" },
    x: 30, opacity: 0, duration: 0.6, ease: "power2.out", delay: 0.2
});
gsap.from(".anim-footer-link-2", {
    scrollTrigger: { trigger: ".anim-footer-link-2", start: "top 95%", toggleActions: "play none none reverse" },
    x: 30, opacity: 0, duration: 0.6, ease: "power2.out", delay: 0.35
});
gsap.from(".anim-footer-link-3", {
    scrollTrigger: { trigger: ".anim-footer-link-3", start: "top 95%", toggleActions: "play none none reverse" },
    x: 30, opacity: 0, duration: 0.6, ease: "power2.out", delay: 0.5
});
gsap.from(".anim-footer-nav-1", {
    scrollTrigger: { trigger: ".anim-footer-nav-1", start: "top 95%", toggleActions: "play none none reverse" },
    y: 20, opacity: 0, duration: 0.6, ease: "power2.out", delay: 0.4
});
gsap.from(".anim-footer-nav-2", {
    scrollTrigger: { trigger: ".anim-footer-nav-2", start: "top 95%", toggleActions: "play none none reverse" },
    y: 20, opacity: 0, duration: 0.6, ease: "power2.out", delay: 0.5
});
gsap.from(".anim-footer-nav-3", {
    scrollTrigger: { trigger: ".anim-footer-nav-3", start: "top 95%", toggleActions: "play none none reverse" },
    y: 20, opacity: 0, duration: 0.6, ease: "power2.out", delay: 0.6
});
gsap.from(".anim-footer-nav-4", {
    scrollTrigger: { trigger: ".anim-footer-nav-4", start: "top 95%", toggleActions: "play none none reverse" },
    y: 20, opacity: 0, duration: 0.6, ease: "power2.out", delay: 0.7
});
gsap.from(".anim-footer-copyright", {
    scrollTrigger: { trigger: ".anim-footer-copyright", start: "top 95%", toggleActions: "play none none reverse" },
    y: 20, opacity: 0, duration: 0.8, ease: "power2.out", delay: 0.8
});
// Ручное сохранение/восстановление позиции скролла.
// Tailwind CDN достраивает высоту страницы уже после загрузки, поэтому
// нативное восстановление браузера промахивается — фиксируем сами:
// сохраняем позицию перед выгрузкой, восстанавливаем после того,
// как всё отрисовано (window.load), когда высота страницы уже верная.
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

const SCROLL_KEY = '__scrollY';

window.addEventListener('beforeunload', () => {
    sessionStorage.setItem(SCROLL_KEY, String(window.scrollY));
});

window.addEventListener('load', () => {
    // Пришли по якорной ссылке (#hero и т.п.) — не перебиваем её сохранённой позицией
    if (window.location.hash) return;
    const saved = sessionStorage.getItem(SCROLL_KEY);
    if (saved !== null) {
        window.scrollTo(0, parseInt(saved, 10));
    }
});

// Подключаем стили
import './style.css';

// Smooth scroll для якорей
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#' || href.length < 2) return;
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Consultation Form Handling
const consultationForm = document.getElementById('consultationForm');
const formStatus = document.getElementById('formStatus');
const submitBtn = document.getElementById('consultationSubmitBtn');

if (consultationForm) {
    const phoneInput = document.getElementById('phoneInput');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            const x = e.target.value.replace(/\D/g, '').match(/(\d{0,1})(\d{0,3})(\d{0,3})(\d{0,2})(\d{0,2})/);
            if (!x[1]) {
                e.target.value = '';
                return;
            }
            const prefix = x[1] === '7' || x[1] === '8' ? '+7' : '+7';
            e.target.value = !x[2] ? prefix : prefix + ' (' + x[2] + (x[3] ? ') ' + x[3] : '') + (x[4] ? '-' + x[4] : '') + (x[5] ? '-' + x[5] : '');
        });
    }

    consultationForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Отправка...';
            submitBtn.classList.add('opacity-70');
        }

        formStatus.classList.remove('hidden', 'text-green-300', 'border-green-300/30', 'bg-green-400/10', 'text-red-300', 'border-red-300/30', 'bg-red-400/10');

        const formData = new FormData(consultationForm);
        formData.append('subject', 'Заявка на консультацию');

        const formTimeInput = document.getElementById('formTime');
        if (formTimeInput) {
            formTimeInput.value = Math.floor(Date.now() / 1000);
        }

        try {
            const response = await fetch('https://formspree.io/f/mrenqgjq', {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            const data = await response.json();

            if (response.ok && data.status !== 'error') {
                formStatus.textContent = data.message || 'Спасибо! Мы скоро с вами свяжемся.';
                formStatus.classList.add('text-green-300', 'border-green-300/30', 'bg-green-400/10');
                consultationForm.reset();
            } else {
                formStatus.textContent = data.message || 'Произошла ошибка при отправке.';
                formStatus.classList.add('text-red-300', 'border-red-300/30', 'bg-red-400/10');
            }
        } catch (error) {
            console.error('Submission error:', error);
            formStatus.textContent = 'Ошибка сети. Попробуйте связаться с нами напрямую.';
            formStatus.classList.add('text-red-300', 'border-red-300/30', 'bg-red-400/10');
        }

        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Записаться';
            submitBtn.classList.remove('opacity-70');
        }
    });
}

// Подключаем анимации после инициализации DOM
import('./animation.js');
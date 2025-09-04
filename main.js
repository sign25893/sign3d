// Показать страницу после загрузки
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        document.getElementById('preloader').style.display = 'none';
        document.getElementById('body').classList.remove('hidden');
        
        // Запускаем анимации появления
        gsap.fromTo('body', 
            { opacity: 0, scale: 0.95 },
            { opacity: 1, scale: 1, duration: 1, ease: "power2.out" }
        );
    }, 1500);
});

// Инициализация GSAP
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// Анимации для hero секции
gsap.timeline()
    .from('#hero h1', { 
        opacity: 0, 
        y: 100, 
        scale: 0.8, 
        duration: 1.5, 
        ease: "power3.out" 
    })
    .from('#hero p', { 
        opacity: 0, 
        y: 50, 
        duration: 1, 
        ease: "power2.out" 
    }, "-=0.5")
    .from('#hero .flex', { 
        opacity: 0, 
        y: 30, 
        duration: 0.8, 
        ease: "power2.out" 
    }, "-=0.3");

// Анимации для геометрических фигур
gsap.to('.animate-float', {
    y: -20,
    rotation: 180,
    duration: 6,
    ease: "power2.inOut",
    yoyo: true,
    repeat: -1
});

gsap.to('.animate-float-delayed', {
    y: -15,
    rotation: -180,
    duration: 8,
    ease: "power2.inOut",
    yoyo: true,
    repeat: -1,
    delay: 2
});

gsap.to('.animate-float-slow', {
    y: -10,
    rotation: 90,
    duration: 10,
    ease: "power2.inOut",
    yoyo: true,
    repeat: -1,
    delay: 4
});

// Анимации для секций при скролле
gsap.utils.toArray('section').forEach(section => {
    gsap.fromTo(section, 
        { 
            opacity: 0, 
            y: 60,
            scale: 0.95
        },
        {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                end: "bottom 20%",
                toggleActions: "play none none reverse"
            }
        }
    );
});

// Анимации для карточек услуг
gsap.utils.toArray('.service-card').forEach((card, index) => {
    gsap.fromTo(card,
        { 
            opacity: 0, 
            y: 50,
            rotationY: -15
        },
        {
            opacity: 1,
            y: 0,
            rotationY: 0,
            duration: 1,
            ease: "power2.out",
            delay: index * 0.2,
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        }
    );
});

// Анимации для портфолио
gsap.utils.toArray('.portfolio-item').forEach((item, index) => {
    gsap.fromTo(item,
        { 
            opacity: 0, 
            y: 40,
            scale: 0.9
        },
        {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: "back.out(1.7)",
            delay: index * 0.15,
            scrollTrigger: {
                trigger: item,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        }
    );
});

// Параллакс эффект для фоновых элементов
gsap.to('.fixed.inset-0.overflow-hidden.pointer-events-none > div', {
    yPercent: -50,
    ease: "none",
    scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});

// Анимации для текста с градиентом
gsap.to('.bg-gradient-to-r', {
    backgroundPosition: "200% 50%",
    duration: 3,
    ease: "power2.inOut",
    yoyo: true,
    repeat: -1
});

// Инициализация слайдера для отзывов
$(document).ready(function(){
    $('.testimonial-slider').slick({
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 4000,
        arrows: true,
        dots: true,
        pauseOnHover: true,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    arrows: false,
                    dots: true
                }
            }
        ]
    });
});

// Обработка мобильного меню и формы
document.addEventListener('DOMContentLoaded', () => {
    // Мобильное меню
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const body = document.body;

    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        
        // Анимация появления/скрытия
        if (!mobileMenu.classList.contains('hidden')) {
            gsap.fromTo(mobileMenu, 
                { opacity: 0, y: -20 },
                { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }
            );
        }
        
        // Блокировка скролла
        body.style.overflow = mobileMenu.classList.contains('hidden') ? 'auto' : 'hidden';
    });

    // Закрытие меню при клике на ссылку
    document.querySelectorAll('#mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            body.style.overflow = 'auto';
        });
    });

    // Обработка формы
    const form = document.getElementById('orderForm');
    const formMessage = document.getElementById('formMessage');

    form.addEventListener('submit', (e) => {
        // Проверяем валидность перед отправкой
        const name = form.querySelector('#name').value.trim();
        const email = form.querySelector('#email').value.trim();
        const type = form.querySelector('#type').value;
        const description = form.querySelector('#description').value.trim();
        const file = form.querySelector('#file').files[0];

        // Сбрасываем ошибки
        form.querySelectorAll('.error').forEach(error => {
            error.classList.add('hidden');
            error.textContent = '';
        });

        // Валидация
        let hasError = false;

        if (!name) {
            showError('#name', 'Имя обязательно');
            hasError = true;
        }
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showError('#email', 'Введите корректный email');
            hasError = true;
        }
        if (!type) {
            showError('#type', 'Выберите тип услуги');
            hasError = true;
        }
        if (!description) {
            showError('#description', 'Опишите ваш заказ');
            hasError = true;
        }
        if (file) {
            showFormMessage('Файлы не поддерживаются в бесплатной версии Formspree. Отправьте файл через Telegram (@sign3dru) или email (molmloa20@gmail.com).', 'warning');
            hasError = true;
        }

        if (hasError) {
            e.preventDefault();
            return;
        }

        // Показываем статус отправки
        showFormMessage('Отправка заказа...', 'info');

        // Обработка успешной отправки
        form.addEventListener('formdata', () => {
            showFormMessage('Заказ успешно отправлен! Мы свяжемся с вами по email.', 'success');
            form.reset();
            
            // Анимация успешной отправки
            gsap.to(form, {
                scale: 1.02,
                duration: 0.2,
                yoyo: true,
                repeat: 1
            });
        }, { once: true });
    });

    // Функция показа ошибок
    function showError(selector, message) {
        const errorElement = form.querySelector(selector).nextElementSibling;
        errorElement.textContent = message;
        errorElement.classList.remove('hidden');
        
        // Анимация ошибки
        gsap.to(form.querySelector(selector), {
            x: [-5, 5, -5, 5, 0],
            duration: 0.5,
            ease: "power2.out"
        });
    }

    // Функция показа сообщений формы
    function showFormMessage(message, type) {
        formMessage.textContent = message;
        formMessage.className = `bg-gradient-to-r ${type === 'success' ? 'from-green-500/20 to-cyan-500/20 text-green-400 border-green-500/30' : 
                                                      type === 'warning' ? 'from-yellow-500/20 to-orange-500/20 text-yellow-400 border-yellow-500/30' : 
                                                      'from-blue-500/20 to-cyan-500/20 text-blue-400 border-blue-500/30'} p-6 rounded-2xl text-center animate-fadeIn border mb-6`;
        formMessage.classList.remove('hidden');
        
        if (type !== 'info') {
            setTimeout(() => {
                formMessage.classList.add('hidden');
            }, 5000);
        }
    }
});

// Плавная прокрутка для навигации
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            gsap.to(window, {
                duration: 1.5,
                scrollTo: { y: target, offsetY: 80 },
                ease: "power2.inOut"
            });
        }
    });
});

// Анимации для иконок в услугах
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        const icon = card.querySelector('.w-16.h-16');
        gsap.to(icon, {
            scale: 1.1,
            rotation: 5,
            duration: 0.3,
            ease: "power2.out"
        });
    });
    
    card.addEventListener('mouseleave', () => {
        const icon = card.querySelector('.w-16.h-16');
        gsap.to(icon, {
            scale: 1,
            rotation: 0,
            duration: 0.3,
            ease: "power2.out"
        });
    });
});

// Эффект параллакса для hero секции
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.getElementById('hero');
    const rate = scrolled * -0.5;
    
    gsap.to(hero, {
        y: rate,
        duration: 0.1,
        ease: "none"
    });
});

// Анимации для появления элементов при скролле
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in-on-scroll').forEach(el => {
    observer.observe(el);
});

// Эффект печатающегося текста для заголовка
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Запуск эффекта печати после загрузки
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('#hero h1');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 150);
        }, 2000);
    }
});

// Анимации для кнопок
document.querySelectorAll('button, a[href^="#"]').forEach(button => {
    button.addEventListener('mouseenter', () => {
        gsap.to(button, {
            scale: 1.05,
            duration: 0.2,
            ease: "power2.out"
        });
    });
    
    button.addEventListener('mouseleave', () => {
        gsap.to(button, {
            scale: 1,
            duration: 0.2,
            ease: "power2.out"
        });
    });
});

// Эффект свечения для градиентных элементов
gsap.to('.bg-gradient-to-r', {
    boxShadow: "0 0 30px rgba(6, 182, 212, 0.3)",
    duration: 2,
    yoyo: true,
    repeat: -1,
    ease: "power2.inOut"
});

// Анимации для фоновых элементов
gsap.to('.fixed.inset-0.overflow-hidden.pointer-events-none > div', {
    scale: 1.2,
    opacity: 0.8,
    duration: 8,
    yoyo: true,
    repeat: -1,
    ease: "power2.inOut",
    stagger: 2
});
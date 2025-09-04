// Основной JavaScript файл для SIGN3D

// Данные об услугах
const servicesData = {
    modeling: {
        title: "3D Моделирование",
        description: "Создаем точные модели для игр, промышленности и искусства с использованием передовых технологий",
        features: [
            "Профессиональное моделирование в Blender, Maya, 3ds Max",
            "Создание персонажей, окружения и технических моделей",
            "Оптимизация для игр и рендеринга",
            "Текстурирование и UV-развертка",
            "Анимация и риггинг персонажей",
            "Экспорт в различные форматы (FBX, OBJ, STL)"
        ],
        technologies: ["Blender", "Maya", "3ds Max", "ZBrush", "Substance Painter"],
        pricing: "От 5000₽ за простую модель",
        timeline: "1-7 дней в зависимости от сложности",
        examples: [
            "Игровые персонажи и NPC",
            "Промышленные прототипы",
            "Архитектурные визуализации",
            "Медицинские модели",
            "Художественные скульптуры"
        ]
    },
    printing: {
        title: "3D Печать",
        description: "Высококачественная печать с использованием современных материалов и технологий",
        features: [
            "FDM печать на профессиональных принтерах",
            "SLA печать для высокоточной детализации",
            "Широкий выбор материалов (PLA, ABS, PETG, TPU)",
            "Постобработка и финишинг",
            "Контроль качества на каждом этапе",
            "Упаковка и доставка"
        ],
        technologies: ["FDM", "SLA", "PLA", "ABS", "PETG", "TPU", "Resin"],
        pricing: "От 100₽ за грамм материала + работа",
        timeline: "1-3 дня в зависимости от размера",
        examples: [
            "Прототипы и макеты",
            "Детали для механизмов",
            "Архитектурные модели",
            "Художественные изделия",
            "Функциональные прототипы"
        ]
    },
    consulting: {
        title: "Консультации",
        description: "Поможем выбрать лучшие решения для ваших 3D-проектов и оптимизируем процесс",
        features: [
            "Анализ требований и техническое задание",
            "Выбор оптимальных технологий и материалов",
            "Планирование проекта и временные рамки",
            "Оптимизация дизайна для производства",
            "Консультации по постобработке",
            "Поддержка на всех этапах проекта"
        ],
        technologies: ["3D моделирование", "3D печать", "Материаловедение", "Проектирование"],
        pricing: "От 2000₽ за час консультации",
        timeline: "Гибкий график",
        examples: [
            "Техническое консультирование",
            "Выбор материалов",
            "Оптимизация дизайна",
            "Планирование производства",
            "Обучение технологиям"
        ]
    }
};

// Функция открытия модального окна с деталями услуги
function toggleServiceDetails(serviceType) {
    const modal = document.getElementById('serviceModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalContent = document.getElementById('modalContent');
    
    const service = servicesData[serviceType];
    if (!service) return;
    
    // Заполняем заголовок
    modalTitle.textContent = service.title;
    
    // Создаем контент
    modalContent.innerHTML = `
        <div class="space-y-8">
            <!-- Описание -->
            <div>
                <h4 class="text-xl font-semibold text-white mb-3">Описание услуги</h4>
                <p class="text-lg leading-relaxed">${service.description}</p>
            </div>
            
            <!-- Возможности -->
            <div>
                <h4 class="text-xl font-semibold text-white mb-3">Что мы предлагаем</h4>
                <ul class="space-y-2">
                    ${service.features.map(feature => `
                        <li class="flex items-start">
                            <svg class="w-5 h-5 text-cyan-400 mt-0.5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>${feature}</span>
                        </li>
                    `).join('')}
                </ul>
            </div>
            
            <!-- Технологии -->
            <div>
                <h4 class="text-xl font-semibold text-white mb-3">Используемые технологии</h4>
                <div class="flex flex-wrap gap-2">
                    ${service.technologies.map(tech => `
                        <span class="px-3 py-1 bg-white/10 rounded-full text-sm border border-white/20">${tech}</span>
                    `).join('')}
                </div>
            </div>
            
            <!-- Примеры работ -->
            <div>
                <h4 class="text-xl font-semibold text-white mb-3">Примеры работ</h4>
                <ul class="space-y-2">
                    ${service.examples.map(example => `
                        <li class="flex items-start">
                            <svg class="w-5 h-5 text-purple-400 mt-0.5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                            </svg>
                            <span>${example}</span>
                        </li>
                    `).join('')}
                </ul>
            </div>
            
            <!-- Цены и сроки -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="bg-white/5 rounded-2xl p-6 border border-white/10">
                    <h5 class="text-lg font-semibold text-white mb-2">Стоимость</h5>
                    <p class="text-cyan-400 font-medium">${service.pricing}</p>
                </div>
                <div class="bg-white/5 rounded-2xl p-6 border border-white/10">
                    <h5 class="text-lg font-semibold text-white mb-2">Сроки выполнения</h5>
                    <p class="text-purple-400 font-medium">${service.timeline}</p>
                </div>
            </div>
            
            <!-- Призыв к действию -->
            <div class="text-center bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-2xl p-6 border border-cyan-500/20">
                <h4 class="text-xl font-semibold text-white mb-3">Готовы начать проект?</h4>
                <p class="text-white/80 mb-4">Свяжитесь с нами для обсуждения деталей и получения точной оценки</p>
                <div class="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="#order" onclick="closeServiceModal()" class="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105">
                        Заказать услугу
                    </a>
                    <a href="https://t.me/sign3dru" target="_blank" class="px-6 py-3 border border-white/20 text-white font-medium rounded-xl hover:bg-white/10 transition-all duration-300">
                        Написать в Telegram
                    </a>
                </div>
            </div>
        </div>
    `;
    
    // Показываем модальное окно с анимацией
    modal.classList.remove('hidden');
    modal.classList.add('animate-modal-fade-in');
    
    // Блокируем скролл
    document.body.style.overflow = 'hidden';
}

// Функция закрытия модального окна
function closeServiceModal() {
    const modal = document.getElementById('serviceModal');
    
    // Скрываем модальное окно
    modal.classList.add('animate-modal-fade-out');
    
    setTimeout(() => {
        modal.classList.remove('animate-modal-fade-in', 'animate-modal-fade-out');
        modal.classList.add('hidden');
        
        // Восстанавливаем скролл
        document.body.style.overflow = 'auto';
    }, 300);
}

// Закрытие модального окна по клику вне его
document.addEventListener('click', function(event) {
    const modal = document.getElementById('serviceModal');
    if (event.target === modal) {
        closeServiceModal();
    }
});

// Закрытие модального окна по Escape
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeServiceModal();
    }
});

// Анимация появления страницы
document.addEventListener('DOMContentLoaded', function() {
    // Показываем body после загрузки
    const body = document.getElementById('body');
    if (body) {
        body.classList.remove('hidden');
    }
    
    // Скрываем прелоадер
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 1000);
    }
    
    // Инициализация слайдера отзывов
    if (typeof $ !== 'undefined' && $.fn.slick) {
        $('.testimonial-slider').slick({
            dots: true,
            infinite: true,
            speed: 500,
            slidesToShow: 1,
            slidesToScroll: 1,
            autoplay: true,
            autoplaySpeed: 5000,
            responsive: [
                {
                    breakpoint: 768,
                    settings: {
                        arrows: false
                    }
                }
            ]
        });
    }
    
    // Плавная прокрутка для якорных ссылок
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Мобильное меню
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
    
    // Валидация формы
    const orderForm = document.getElementById('orderForm');
    if (orderForm) {
        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Простая валидация
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const type = document.getElementById('type').value;
            const description = document.getElementById('description').value.trim();
            
            if (!name || !email || !type || !description) {
                alert('Пожалуйста, заполните все обязательные поля');
                return;
            }
            
            // Показываем сообщение об успехе
            const formMessage = document.getElementById('formMessage');
            if (formMessage) {
                formMessage.textContent = 'Спасибо! Ваша заявка отправлена. Мы свяжемся с вами в ближайшее время.';
                formMessage.classList.remove('hidden');
                
                // Скрываем сообщение через 5 секунд
                setTimeout(() => {
                    formMessage.classList.add('hidden');
                }, 5000);
            }
            
            // Очищаем форму
            orderForm.reset();
        });
    }
});

// GSAP анимации (если подключена библиотека)
if (typeof gsap !== 'undefined') {
    // Анимация появления элементов при скролле
    gsap.registerPlugin(ScrollTrigger);
    
    // Анимация для карточек услуг
    gsap.utils.toArray('.service-card').forEach((card, i) => {
        gsap.fromTo(card, 
            { 
                opacity: 0, 
                y: 50,
                scale: 0.9
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                delay: i * 0.2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: card,
                    start: "top 80%",
                    end: "bottom 20%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });
    
    // Анимация для портфолио
    gsap.utils.toArray('.portfolio-item').forEach((item, i) => {
        gsap.fromTo(item,
            {
                opacity: 0,
                y: 60,
                rotationY: 15
            },
            {
                opacity: 1,
                y: 0,
                rotationY: 0,
                duration: 1,
                delay: i * 0.3,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: item,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });
}
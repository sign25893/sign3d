// Основной JavaScript файл для SIGN3D

// Данные об услугах с расширенной информацией
const servicesData = {
    modeling: {
        title: "3D Моделирование",
        subtitle: "Создаем будущее по вашим чертежам",
        description: "Профессиональное 3D моделирование для любых задач: от игровых персонажей до промышленных прототипов. Используем передовые технологии и программное обеспечение для создания точных, детализированных моделей.",
        icon: "🎨",
        features: [
            "Профессиональное моделирование в Blender, Maya, 3ds Max",
            "Создание персонажей, окружения и технических моделей",
            "Оптимизация для игр и рендеринга",
            "Текстурирование и UV-развертка",
            "Анимация и риггинг персонажей",
            "Экспорт в различные форматы (FBX, OBJ, STL)",
            "Подготовка для 3D печати",
            "Создание технических чертежей"
        ],
        technologies: ["Blender", "Maya", "3ds Max", "ZBrush", "Substance Painter", "Fusion 360"],
        pricing: "От 5000₽ за простую модель",
        timeline: "1-7 дней в зависимости от сложности",
        examples: [
            "🎮 Игровые персонажи и NPC",
            "🏭 Промышленные прототипы",
            "🏗️ Архитектурные визуализации",
            "🏥 Медицинские модели",
            "🎭 Художественные скульптуры",
            "🚗 Автомобильные детали",
            "🤖 Роботы и механизмы"
        ],
        benefits: [
            "Быстрое прототипирование",
            "Высокая точность детализации",
            "Готовность к производству",
            "Техническая поддержка"
        ]
    },
    printing: {
        title: "3D Печать",
        subtitle: "Материализуем ваши идеи",
        description: "Высококачественная 3D печать с использованием современных материалов и технологий. От быстрого прототипирования до серийного производства - мы воплощаем ваши проекты в реальность.",
        icon: "🖨️",
        features: [
            "FDM печать на профессиональных принтерах",
            "SLA печать для высокоточной детализации",
            "Широкий выбор материалов (PLA, ABS, PETG, TPU)",
            "Постобработка и финишинг",
            "Контроль качества на каждом этапе",
            "Упаковка и доставка",
            "Покраска и текстурирование",
            "Сборка сложных конструкций"
        ],
        technologies: ["FDM", "SLA", "PLA", "ABS", "PETG", "TPU", "Resin", "Carbon Fiber"],
        pricing: "От 100₽ за грамм материала + работа",
        timeline: "1-3 дня в зависимости от размера",
        examples: [
            "🔧 Прототипы и макеты",
            "⚙️ Детали для механизмов",
            "🏛️ Архитектурные модели",
            "🎨 Художественные изделия",
            "🚀 Функциональные прототипы",
            "🏠 Интерьерные элементы",
            "🎯 Точные копии"
        ],
        benefits: [
            "Быстрое изготовление",
            "Высокое качество",
            "Разнообразие материалов",
            "Постобработка включена"
        ]
    },
    consulting: {
        title: "Консультации",
        subtitle: "Экспертный совет для ваших проектов",
        description: "Поможем выбрать лучшие решения для ваших 3D-проектов и оптимизируем весь процесс от идеи до готового изделия. Наши эксперты поделятся знаниями и опытом.",
        icon: "💡",
        features: [
            "Анализ требований и техническое задание",
            "Выбор оптимальных технологий и материалов",
            "Планирование проекта и временные рамки",
            "Оптимизация дизайна для производства",
            "Консультации по постобработке",
            "Поддержка на всех этапах проекта",
            "Обучение технологиям 3D",
            "Аудит существующих проектов"
        ],
        technologies: ["3D моделирование", "3D печать", "Материаловедение", "Проектирование", "Производство"],
        pricing: "От 2000₽ за час консультации",
        timeline: "Гибкий график",
        examples: [
            "📋 Техническое консультирование",
            "🔍 Выбор материалов",
            "⚡ Оптимизация дизайна",
            "📅 Планирование производства",
            "🎓 Обучение технологиям",
            "🔧 Техническая поддержка",
            "📊 Анализ проектов"
        ],
        benefits: [
            "Экспертные знания",
            "Экономия времени",
            "Оптимизация затрат",
            "Долгосрочная поддержка"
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
    
    // Создаем контент с расширенной информацией
    modalContent.innerHTML = `
        <div class="space-y-8">
            <!-- Заголовок с иконкой -->
            <div class="text-center pb-6 border-b border-white/10">
                <div class="text-6xl mb-4">${service.icon}</div>
                <h4 class="text-2xl font-semibold text-white mb-2">${service.subtitle}</h4>
                <p class="text-lg leading-relaxed text-white/80">${service.description}</p>
            </div>
            
            <!-- Преимущества -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                ${service.benefits.map(benefit => `
                    <div class="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-xl p-4 border border-cyan-500/20">
                        <div class="flex items-center">
                            <svg class="w-5 h-5 text-cyan-400 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span class="text-white font-medium">${benefit}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <!-- Возможности -->
            <div>
                <h4 class="text-xl font-semibold text-white mb-4 flex items-center">
                    <svg class="w-6 h-6 text-cyan-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    Что мы предлагаем
                </h4>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                    ${service.features.map(feature => `
                        <div class="flex items-start bg-white/5 rounded-lg p-3 border border-white/10">
                            <svg class="w-5 h-5 text-cyan-400 mt-0.5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span class="text-white/90">${feature}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <!-- Технологии -->
            <div>
                <h4 class="text-xl font-semibold text-white mb-4 flex items-center">
                    <svg class="w-6 h-6 text-purple-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
                    </svg>
                    Используемые технологии
                </h4>
                <div class="flex flex-wrap gap-3">
                    ${service.technologies.map(tech => `
                        <span class="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full text-sm border border-purple-500/30 text-white font-medium hover:from-purple-500/30 hover:to-pink-500/30 transition-all duration-300">
                            ${tech}
                        </span>
                    `).join('')}
                </div>
            </div>
            
            <!-- Примеры работ -->
            <div>
                <h4 class="text-xl font-semibold text-white mb-4 flex items-center">
                    <svg class="w-6 h-6 text-yellow-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                    </svg>
                    Примеры работ
                </h4>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                    ${service.examples.map(example => `
                        <div class="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-lg p-3 border border-yellow-500/20">
                            <span class="text-white/90">${example}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <!-- Цены и сроки -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-2xl p-6 border border-cyan-500/20">
                    <h5 class="text-lg font-semibold text-white mb-2 flex items-center">
                        <svg class="w-5 h-5 text-cyan-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
                        </svg>
                        Стоимость
                    </h5>
                    <p class="text-cyan-400 font-medium text-lg">${service.pricing}</p>
                </div>
                <div class="bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl p-6 border border-purple-500/20">
                    <h5 class="text-lg font-semibold text-white mb-2 flex items-center">
                        <svg class="w-5 h-5 text-purple-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                        Сроки выполнения
                    </h5>
                    <p class="text-purple-400 font-medium text-lg">${service.timeline}</p>
                </div>
            </div>
            
            <!-- Призыв к действию -->
            <div class="text-center bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 rounded-2xl p-8 border border-cyan-500/20">
                <h4 class="text-2xl font-bold text-white mb-3">🚀 Готовы начать проект?</h4>
                <p class="text-white/80 mb-6 text-lg">Свяжитесь с нами для обсуждения деталей и получения точной оценки. Мы поможем воплотить ваши идеи в реальность!</p>
                <div class="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="#order" onclick="closeServiceModal()" class="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-500/25">
                        ✨ Заказать услугу
                    </a>
                    <a href="https://t.me/sign3dru" target="_blank" class="px-8 py-4 border-2 border-white/20 text-white font-medium rounded-xl hover:bg-white/10 hover:border-white/30 transition-all duration-300 backdrop-blur-sm">
                        💬 Написать в Telegram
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
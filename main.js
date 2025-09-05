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
        technologies: ["Blender", "Maya", "3ds Max", "ZBrush", "Substance Painter", "Fusion 360", "SolidWorks"],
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
    development: {
        title: "Разработка ПО",
        subtitle: "Программное обеспечение и встраиваемые системы",
        description: "Полный цикл разработки программного обеспечения: от консольных приложений до сложных встраиваемых систем и промышленных ПЛК. Создаем надежные, производительные и масштабируемые решения для любых задач.",
        icon: "💻",
        features: [
            "Встраиваемые системы на микроконтроллерах",
            "Промышленные ПЛК и SCADA системы",
            "Консольные и GUI приложения",
            "Веб-приложения и REST API",
            "Мобильные приложения (iOS/Android)",
            "Системы автоматизации и IoT",
            "Базы данных и аналитика",
            "Облачные решения и DevOps"
        ],
        technologies: ["C/C++", "Python", "JavaScript", "TypeScript", "Arduino", "Raspberry Pi", "STM32", "ESP32", "PLC", "SCADA", "React", "Node.js", "Docker", "Linux", "SQL", "MongoDB"],
        pricing: "От 8000₽ за проект",
        timeline: "1-30 дней в зависимости от сложности",
        examples: [
            "🏭 Системы мониторинга промышленного оборудования",
            "🏠 Умный дом и IoT решения",
            "📱 Мобильные приложения для бизнеса",
            "🌐 Веб-платформы и дашборды",
            "🤖 Автоматизация производственных процессов",
            "📊 Системы сбора и анализа данных",
            "🔧 Консольные утилиты и скрипты",
            "☁️ Облачные сервисы и API"
        ],
        benefits: [
            "Полный цикл разработки",
            "Современные технологии и фреймворки",
            "Высокая надежность и производительность",
            "Подробная документация",
            "Техническая поддержка 24/7",
            "Масштабируемость решений"
        ]
    },
    consulting: {
        title: "Консультации",
        subtitle: "Экспертный совет для ваших проектов",
        description: "Поможем выбрать лучшие решения для ваших 3D-проектов, разработки ПО и оптимизируем весь процесс от идеи до готового продукта. Наши эксперты поделятся знаниями и опытом.",
        icon: "💡",
        features: [
            "Анализ требований и техническое задание",
            "Выбор оптимальных технологий и архитектуры",
            "Планирование проекта и временные рамки",
            "Оптимизация дизайна и производительности",
            "Консультации по разработке ПО",
            "Поддержка на всех этапах проекта",
            "Обучение технологиям 3D и программированию",
            "Аудит существующих проектов"
        ],
        technologies: ["3D моделирование", "3D печать", "Программирование", "Встраиваемые системы", "Материаловедение", "Проектирование", "Производство"],
        pricing: "От 2000₽ за час консультации",
        timeline: "Гибкий график",
        examples: [
            "📋 Техническое консультирование",
            "🔍 Выбор технологий и архитектуры",
            "⚡ Оптимизация производительности",
            "📅 Планирование разработки",
            "🎓 Обучение технологиям",
            "🔧 Техническая поддержка",
            "📊 Анализ и аудит проектов"
        ],
        benefits: [
            "Экспертные знания",
            "Экономия времени и ресурсов",
            "Оптимизация затрат",
            "Долгосрочная поддержка"
        ]
    }
};

// Функция раскрытия деталей услуги
function toggleServiceDetails(serviceType, event) {
    console.log('Раскрываем детали для:', serviceType);
    
    const detailsElement = document.getElementById(serviceType + '-details');
    const arrow = event.currentTarget.querySelector('.service-arrow');
    
    if (!detailsElement) {
        console.error('Элемент деталей не найден:', serviceType);
        return;
    }
    
    // Переключаем видимость
    if (detailsElement.classList.contains('hidden')) {
        detailsElement.classList.remove('hidden');
        arrow.style.transform = 'rotate(180deg)';
        console.log('Детали показаны');
    } else {
        detailsElement.classList.add('hidden');
        arrow.style.transform = 'rotate(0deg)';
        console.log('Детали скрыты');
    }
}





// Анимация появления страницы
document.addEventListener('DOMContentLoaded', function() {
    console.log('Страница загружена, инициализируем...');
    
    // Показываем body после загрузки
    const body = document.getElementById('body');
    if (body) {
        body.classList.remove('hidden');
    }
    
    // Проверяем наличие данных об услугах
    console.log('Данные об услугах:', servicesData);
    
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
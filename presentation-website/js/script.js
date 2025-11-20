document.addEventListener('DOMContentLoaded', function() {
    // Получаем все слайды
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const slideIndicatorsContainer = document.querySelector('.slide-indicators');
    const currentSlideSpan = document.getElementById('current-slide');
    const totalSlidesSpan = document.getElementById('total-slides');
    
    let currentSlideIndex = 0;
    const totalSlides = slides.length;
    
    // Обновляем счетчик слайдов
    function updateSlideCounter() {
        currentSlideSpan.textContent = currentSlideIndex + 1;
        totalSlidesSpan.textContent = totalSlides;
    }
    
    // Обновляем индикаторы слайдов
    function updateIndicators() {
        // Очищаем контейнер индикаторов
        slideIndicatorsContainer.innerHTML = '';
        
        // Создаем индикаторы для каждого слайда
        for (let i = 0; i < totalSlides; i++) {
            const indicator = document.createElement('div');
            indicator.classList.add('slide-indicator');
            if (i === currentSlideIndex) {
                indicator.classList.add('active');
            }
            
            // Добавляем обработчик клика
            indicator.addEventListener('click', function() {
                goToSlide(i);
            });
            
            slideIndicatorsContainer.appendChild(indicator);
        }
    }
    
    // Функция переключения на конкретный слайд
    function goToSlide(slideIndex) {
        // Проверяем, что индекс в допустимом диапазоне
        if (slideIndex < 0 || slideIndex >= totalSlides) {
            return;
        }
        
        // Скрываем текущий слайд
        slides[currentSlideIndex].classList.remove('active');
        
        // Обновляем индекс текущего слайда
        currentSlideIndex = slideIndex;
        
        // Показываем новый слайд
        slides[currentSlideIndex].classList.add('active');
        
        // Обновляем счетчик и индикаторы
        updateSlideCounter();
        updateIndicators();
        
        // Прокручиваем к началу слайда
        slides[currentSlideIndex].scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    
    // Функция перехода к следующему слайду
    function nextSlide() {
        if (currentSlideIndex < totalSlides - 1) {
            goToSlide(currentSlideIndex + 1);
        }
    }
    
    // Функция перехода к предыдущему слайду
    function prevSlide() {
        if (currentSlideIndex > 0) {
            goToSlide(currentSlideIndex - 1);
        }
    }
    
    // Добавляем обработчики событий для кнопок
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    
    // Добавляем обработчики клавиатурных событий
    document.addEventListener('keydown', function(event) {
        // Вправо или пробел - следующий слайд
        if (event.key === 'ArrowRight' || event.key === ' ') {
            event.preventDefault();
            nextSlide();
        }
        // Влево - предыдущий слайд
        else if (event.key === 'ArrowLeft') {
            event.preventDefault();
            prevSlide();
        }
        // Клавиши 1-9 для быстрого перехода к слайдам
        else if (event.key >= '1' && event.key <= '9') {
            const slideNum = parseInt(event.key);
            if (slideNum <= totalSlides) {
                goToSlide(slideNum - 1);
            }
        }
    });
    
    // Добавляем touch события для мобильных устройств
    let touchStartX = 0;
    let touchEndX = 0;
    
    document.addEventListener('touchstart', function(event) {
        touchStartX = event.changedTouches[0].screenX;
    }, false);
    
    document.addEventListener('touchend', function(event) {
        touchEndX = event.changedTouches[0].screenX;
        handleSwipe();
    }, false);
    
    function handleSwipe() {
        const swipeThreshold = 50; // минимальное расстояние свайпа в пикселях
        
        if (touchStartX - touchEndX > swipeThreshold) {
            // Свайп влево - следующий слайд
            nextSlide();
        } else if (touchEndX - touchStartX > swipeThreshold) {
            // Свайп вправо - предыдущий слайд
            prevSlide();
        }
    }
    
    // Инициализация
    updateSlideCounter();
    updateIndicators();
    
    // Анимация для элементов при показе слайда
    const observerOptions = {
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Применяем анимацию к определенным элементам
    document.querySelectorAll('.result-card, .comparison-item, .tech-item, .level, .milestone').forEach(el => {
        el.style.opacity = 0;
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
    
    // Добавляем специальные эффекты для определенных слайдов
    function applySlideEffects() {
        // Эффекты для слайда 3 (пирамида)
        if (currentSlideIndex === 2) {
            setTimeout(() => {
                const pyramidLevels = document.querySelectorAll('.pyramid-level');
                pyramidLevels.forEach((level, index) => {
                    setTimeout(() => {
                        level.style.opacity = '1';
                        level.style.transform = 'scale(1)';
                    }, index * 200);
                });
            }, 300);
        }
        
        // Эффекты для слайда 9 (результаты)
        if (currentSlideIndex === 8) {
            setTimeout(() => {
                const resultCards = document.querySelectorAll('.result-card');
                resultCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, index * 150);
                });
            }, 300);
        }
    }
    
    // Добавляем обработчик для переключения слайдов
    const originalGoToSlide = goToSlide;
    goToSlide = function(slideIndex) {
        originalGoToSlide.call(this, slideIndex);
        applySlideEffects();
    };
    
    // Применяем эффекты при инициализации
    applySlideEffects();
});

// Добавляем функцию для автоматического показа слайдов (по желанию)
let autoPlayInterval;
let isAutoPlay = false;

function toggleAutoPlay() {
    const playPauseBtn = document.getElementById('auto-play-btn');
    
    if (!isAutoPlay) {
        autoPlayInterval = setInterval(() => {
            const nextSlideIndex = (currentSlideIndex + 1) % totalSlides;
            goToSlide(nextSlideIndex);
        }, 5000); // переключение каждые 5 секунд
        
        isAutoPlay = true;
        if (playPauseBtn) playPauseBtn.textContent = '⏸️ Пауза';
    } else {
        clearInterval(autoPlayInterval);
        isAutoPlay = false;
        if (playPauseBtn) playPauseBtn.textContent = '▶️ Авто';
    }
}


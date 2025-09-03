// Image Slider JavaScript
class ImageSlider {
    constructor() {
        this.currentSlide = 0;
        this.slides = document.querySelectorAll('.slide');
        this.totalSlides = this.slides.length;
        this.autoPlayInterval = null;
        this.autoPlayEnabled = false;
        this.autoPlayDelay = 3000; // 3 seconds
        
        this.init();
    }
    
    // Initialize the slider
    init() {
        // Show first slide on page load
        this.showSlide(this.currentSlide);
        
        // Create slide indicators
        this.createIndicators();
        
        // Add event listeners
        this.addEventListeners();
        
        // Start auto-play by default
        this.toggleAutoPlay();
    }
    
    // Show specific slide
    showSlide(index) {
        // Handle slide boundaries with looping
        if (index >= this.totalSlides) {
            this.currentSlide = 0;
        } else if (index < 0) {
            this.currentSlide = this.totalSlides - 1;
        } else {
            this.currentSlide = index;
        }
        
        // Update slide position
        const slidesContainer = document.querySelector('.slides');
        slidesContainer.style.transform = `translateX(-${this.currentSlide * 100}%)`;
        
        // Update active indicator
        this.updateIndicators();
    }
    
    // Navigate to next slide
    nextSlide() {
        this.showSlide(this.currentSlide + 1);
    }
    
    // Navigate to previous slide
    prevSlide() {
        this.showSlide(this.currentSlide - 1);
    }
    
    // Create slide indicators
    createIndicators() {
        const indicatorsContainer = document.createElement('div');
        indicatorsContainer.className = 'slide-indicators';
        
        for (let i = 0; i < this.totalSlides; i++) {
            const indicator = document.createElement('div');
            indicator.className = 'indicator';
            indicator.setAttribute('data-slide', i);
            indicator.addEventListener('click', () => {
                this.showSlide(i);
            });
            indicatorsContainer.appendChild(indicator);
        }
        
        document.querySelector('.slider-container').appendChild(indicatorsContainer);
        this.updateIndicators();
    }
    
    // Update active indicator
    updateIndicators() {
        const indicators = document.querySelectorAll('.indicator');
        indicators.forEach((indicator, index) => {
            if (index === this.currentSlide) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });
    }
    
    // Toggle auto-play functionality
    toggleAutoPlay() {
        this.autoPlayEnabled = !this.autoPlayEnabled;
        const toggleBtn = document.querySelector('.auto-play-toggle');
        
        if (this.autoPlayEnabled) {
            this.startAutoPlay();
            toggleBtn.textContent = 'Pause Auto-Play';
        } else {
            this.stopAutoPlay();
            toggleBtn.textContent = 'Start Auto-Play';
        }
    }
    
    // Start auto-play
    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, this.autoPlayDelay);
    }
    
    // Stop auto-play
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }
    
    // Add event listeners
    addEventListeners() {
        // Navigation buttons
        document.querySelector('.prev').addEventListener('click', () => {
            this.prevSlide();
            this.restartAutoPlay();
        });
        
        document.querySelector('.next').addEventListener('click', () => {
            this.nextSlide();
            this.restartAutoPlay();
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                this.prevSlide();
                this.restartAutoPlay();
            } else if (e.key === 'ArrowRight') {
                this.nextSlide();
                this.restartAutoPlay();
            } else if (e.key === ' ') {
                e.preventDefault();
                this.toggleAutoPlay();
            }
        });
        
        // Touch events for mobile
        this.addTouchEvents();
        
        // Auto-play toggle button
        const toggleBtn = document.createElement('button');
        toggleBtn.className = 'auto-play-toggle';
        toggleBtn.textContent = 'Pause Auto-Play';
        toggleBtn.addEventListener('click', () => {
            this.toggleAutoPlay();
        });
        document.querySelector('.slider-container').appendChild(toggleBtn);
    }
    
    // Add touch events for mobile devices
    addTouchEvents() {
        const slidesContainer = document.querySelector('.slides');
        let startX, endX;
        
        slidesContainer.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        }, { passive: true });
        
        slidesContainer.addEventListener('touchmove', (e) => {
            endX = e.touches[0].clientX;
        }, { passive: true });
        
        slidesContainer.addEventListener('touchend', () => {
            const diff = startX - endX;
            if (Math.abs(diff) > 50) { // Minimum swipe distance
                if (diff > 0) {
                    this.nextSlide();
                } else {
                    this.prevSlide();
                }
                this.restartAutoPlay();
            }
        }, { passive: true });
    }
    
    // Restart auto-play timer
    restartAutoPlay() {
        if (this.autoPlayEnabled) {
            this.stopAutoPlay();
            this.startAutoPlay();
        }
    }
}

// Initialize the slider when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ImageSlider();
});

// Global functions for HTML onclick attributes (for backward compatibility)
function changeSlide(direction) {
    const slider = new ImageSlider();
    if (direction > 0) {
        slider.nextSlide();
    } else {
        slider.prevSlide();
    }
    slider.restartAutoPlay();
}

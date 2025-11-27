document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. MAIN CAROUSEL LOGIC (Top Banner) --- */
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(document.querySelectorAll('.carousel-slide'));
    const dotsContainer = document.querySelector('.carousel-dots');

    if (slides.length > 0 && track && dotsContainer) {
        const slideWidth = slides[0].getBoundingClientRect().width;
        let currentSlide = 0;
        const totalSlides = slides.length;
        const slideDuration = 5000;

        const moveToSlide = (index) => {
            const transformAmount = index * slideWidth * -1;
            track.style.transform = `translateX(${transformAmount}px)`;
            currentSlide = index;
            updateDots(currentSlide);
        };

        const createDots = () => {
            slides.forEach((slide, index) => {
                const dot = document.createElement('span');
                dot.classList.add('dot');
                if (index === 0) {
                    dot.classList.add('active');
                }
                dot.addEventListener('click', () => {
                    moveToSlide(index);
                    clearInterval(autoSlideInterval);
                    autoSlideInterval = setInterval(nextSlide, slideDuration);
                });
                dotsContainer.appendChild(dot);
            });
        };

        const updateDots = (targetIndex) => {
            const dots = Array.from(dotsContainer.children);
            dots.forEach(dot => dot.classList.remove('active'));
            if (dots[targetIndex]) {
                dots[targetIndex].classList.add('active');
            }
        };

        const nextSlide = () => {
            let targetIndex = (currentSlide + 1) % totalSlides;
            moveToSlide(targetIndex);
        };

        createDots();
        let autoSlideInterval = setInterval(nextSlide, slideDuration);

        window.addEventListener('resize', () => {
            const newSlideWidth = slides[0].getBoundingClientRect().width;
            track.style.transform = `translateX(${currentSlide * newSlideWidth * -1}px)`;
        });
    }

    /* --- 2. OUR PRODUCTS SCROLL ANIMATION LOGIC (Three Cards) --- */
    const productCards = document.querySelectorAll('.product-card');

    if (productCards.length > 0) {
        const observerOptions = {
            root: null, 
            rootMargin: '0px',
            threshold: 0.3 
        };

        const cardObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        productCards.forEach(card => {
            cardObserver.observe(card);
        });
    }

    /* --- 3. TRENDING CARD SCROLL ANIMATION LOGIC (CWS-25, CWS-40 flip up) --- */
    const trendingCards = document.querySelectorAll('.trending-card');

    if (trendingCards.length > 0) {
        const trendingObserverOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const trendingCardObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    // Stagger the animation slightly
                    if (entry.target.classList.contains('card-cws-25')) {
                        entry.target.style.transitionDelay = '0.1s';
                    } else if (entry.target.classList.contains('card-cws-40')) {
                        entry.target.style.transitionDelay = '0.2s';
                    }
                    observer.unobserve(entry.target);
                }
            });
        }, trendingObserverOptions);

        trendingCards.forEach(card => {
            trendingCardObserver.observe(card);
        });
    }

    /* --- 4. TRENDING CAROUSEL SLIDE LOGIC (Arrows) --- */
    const trackTrending = document.querySelector('.trending-product-track');
    const cardsTrending = document.querySelectorAll('.trending-card');
    const leftArrow = document.querySelector('.left-arrow');
    const rightArrow = document.querySelector('.right-arrow');

    if (leftArrow && rightArrow && trackTrending && cardsTrending.length > 0) {
        let currentTrendingIndex = 0;
        const cardWidthWithGap = cardsTrending[0].offsetWidth + 30; 
        const totalItems = cardsTrending.length;
        const maxIndex = totalItems - 2; 

        const updateTrendingCarousel = () => {
            const offset = currentTrendingIndex * -cardWidthWithGap;
            trackTrending.style.transform = `translateX(${offset}px)`;
        };

        rightArrow.addEventListener('click', () => {
            if (currentTrendingIndex < maxIndex) { 
                currentTrendingIndex++;
                updateTrendingCarousel();
            }
        });

        leftArrow.addEventListener('click', () => {
            if (currentTrendingIndex > 0) {
                currentTrendingIndex--;
                updateTrendingCarousel();
            }
        });
    }

/* --- 5. IMAGE-TEXT SPLIT SCROLL ANIMATION LOGIC (New Section) --- */
const discoverySection = document.querySelector('.product-discovery-section'); 
const imageColumn = document.querySelector('.image-slide-left');
const textColumn = document.querySelector('.text-slide-right');

if (discoverySection && imageColumn && textColumn) {
    const discoveryObserverOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const discoveryObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // ADD ANIMATION: When the element enters the viewport
                imageColumn.classList.add('is-visible');
                textColumn.classList.add('is-visible');
            } else {
                // REVERT ANIMATION: When the element leaves the viewport
                imageColumn.classList.remove('is-visible');
                textColumn.classList.remove('is-visible');
            }
        });
    }, discoveryObserverOptions);

    // Observe the main section wrapper
    discoveryObserver.observe(discoverySection); 
}

/* --- 6. FADE-UP ANIMATION LOGIC (Blog Cards, Support & Registration Sections) --- */
// Now selecting all elements with the fade-up-target class
const fadeUpTargets = document.querySelectorAll('.fade-up-target, .blog-card');

if (fadeUpTargets.length > 0) {
    const fadeUpObserverOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2 
    };

    const fadeUpObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Element scrolls into view: add class to trigger animation
                entry.target.classList.add('is-visible');
            } else {
                // Element scrolls out of view: remove class to revert animation
                entry.target.classList.remove('is-visible');
            }
        });
    }, fadeUpObserverOptions);

    fadeUpTargets.forEach(target => {
        fadeUpObserver.observe(target);
    });
}




});


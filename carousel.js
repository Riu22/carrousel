document.addEventListener('DOMContentLoaded', () => {
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(track.children);
    const nextButton = document.querySelector('.carousel-button.next');
    const prevButton = document.querySelector('.carousel-button.prev');
    const dotsNav = document.querySelector('.carousel-nav');
    const dots = Array.from(dotsNav.children);

    let slideWidth = slides[0].getBoundingClientRect().width;

    const loadSlideImages = () => {
        slides.forEach(slide => {
            const contentDiv = slide.querySelector('.slide-content');
            const imageUrl = contentDiv.dataset.image;
            if (imageUrl) {
                contentDiv.style.backgroundImage = `url('${imageUrl}')`;
            }
        });
    };
    loadSlideImages(); 

    const setSlidePosition = (slide, index) => {
        slide.style.left = slideWidth * index + 'px';
    };
    slides.forEach(setSlidePosition);

    const moveToSlide = (currentSlide, targetSlide) => {
        track.style.transform = 'translateX(-' + targetSlide.style.left + ')';
        
        currentSlide.classList.remove('current-slide');
        targetSlide.classList.add('current-slide');
    };

    const updateDots = (currentDot, targetDot) => {
        currentDot.classList.remove('current-slide');
        targetDot.classList.add('current-slide');
    };

    const updateButtons = (targetIndex) => {
        if (targetIndex === 0) {
            prevButton.disabled = true;
            nextButton.disabled = false;
        } else if (targetIndex === slides.length - 1) {
            prevButton.disabled = false;
            nextButton.disabled = true;
        } else {
            prevButton.disabled = false;
            nextButton.disabled = false;
        }
    };


    nextButton.addEventListener('click', () => {
        const currentSlide = track.querySelector('.current-slide');
        const nextSlide = currentSlide.nextElementSibling;
        const currentDot = dotsNav.querySelector('.current-slide');
        const nextDot = currentDot.nextElementSibling;
        const nextIndex = slides.findIndex(slide => slide === nextSlide);

        if (nextSlide) {
            moveToSlide(currentSlide, nextSlide);
            updateDots(currentDot, nextDot);
            updateButtons(nextIndex);
        }
    });

    prevButton.addEventListener('click', () => {
        const currentSlide = track.querySelector('.current-slide');
        const prevSlide = currentSlide.previousElementSibling;
        const currentDot = dotsNav.querySelector('.current-slide');
        const prevDot = currentDot.previousElementSibling;
        const prevIndex = slides.findIndex(slide => slide === prevSlide);

        if (prevSlide) {
            moveToSlide(currentSlide, prevSlide);
            updateDots(currentDot, prevDot);
            updateButtons(prevIndex);
        }
    });

    dotsNav.addEventListener('click', (e) => {
        const targetDot = e.target.closest('button');

        if (!targetDot) return; 

        const currentSlide = track.querySelector('.current-slide');
        const currentDot = dotsNav.querySelector('.current-slide');
        const targetIndex = dots.findIndex(dot => dot === targetDot);
        const targetSlide = slides[targetIndex];

        moveToSlide(currentSlide, targetSlide);
        updateDots(currentDot, targetDot);
        updateButtons(targetIndex);
    });

    let touchStartX = 0;
    let touchEndX = 0;
    const minSwipeDistance = 50; 

    track.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
    });

    track.addEventListener('touchmove', (e) => {
        touchEndX = e.touches[0].clientX;
    });

    track.addEventListener('touchend', () => {
        const distance = touchStartX - touchEndX;

        if (Math.abs(distance) > minSwipeDistance) {
            if (distance > 0) {
                nextButton.click();
            }
            else {
                prevButton.click();
            }
        }
        touchStartX = 0;
        touchEndX = 0;
    });
    
    updateButtons(0); 

    window.addEventListener('resize', () => {
         slideWidth = slides[0].getBoundingClientRect().width; 
         slides.forEach((slide, index) => {
             slide.style.left = slideWidth * index + 'px';
         });
         
         const currentSlide = track.querySelector('.current-slide');
         track.style.transform = 'translateX(-' + currentSlide.style.left + ')';
    });
});
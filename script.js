$(document).ready(function(){
    const $wrapper = $('.slider-wrapper');
    const slideWidth = $('.slide').width();
    const totalSlides = $('.slide').length;
    let currentIndex = 0;
    
    let interval;

    function goToSlide(index) {
        $wrapper.stop().animate(
            { left: -index * slideWidth },  // animate 'left' property
            600,                            // duration in ms
            'swing'                         // timing function
        );
        currentIndex = index;
    }

    function nextSlide() {
        let nextIndex = (currentIndex + 1) % totalSlides;
        goToSlide(nextIndex);
    }

    function prevSlide() {
        let prevIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        goToSlide(prevIndex);
    }

    $('.next').click(function(){ 
        nextSlide();
        resetInterval();
    });

    $('.prev').click(function(){ 
        prevSlide();
        resetInterval();
    });

    function startInterval() {
        interval = setInterval(nextSlide, 3000); // auto-slide every 3 sec
    }

    function resetInterval() {
        clearInterval(interval);
        startInterval();
    }

    startInterval(); // start auto-slide
});

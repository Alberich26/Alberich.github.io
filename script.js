document.addEventListener("DOMContentLoaded", () => {
    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    let currentIndex = 0;
    const autoPlaySpeed = 6000;

    slides.forEach(slide => {
        const bg = slide.getAttribute("data-background");
        slide.style.backgroundImage = `url('${bg}')`;
    });

    function showSlide(index) {
        slides[currentIndex].classList.remove("active");
        dots[currentIndex].classList.remove("active");

        currentIndex = (index + slides.length) % slides.length;

        slides[currentIndex].classList.add("active");
        dots[currentIndex].classList.add("active");
    }

    nextBtn.addEventListener("click", () => {
        showSlide(currentIndex + 1);
        resetAutoPlay();
    });

    prevBtn.addEventListener("click", () => {
        showSlide(currentIndex - 1);
        resetAutoPlay();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            showSlide(index);
            resetAutoPlay();
        });
    });

    let autoPlayInterval = setInterval(() => {
        showSlide(currentIndex + 1);
    }, autoPlaySpeed);

    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        autoPlayInterval = setInterval(() => {
            showSlide(currentIndex + 1);
        }, autoPlaySpeed);
    }
});
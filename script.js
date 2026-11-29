window.addEventListener('scroll', ()=>{

let scroll = window.pageYOffset;

document.querySelector('.h1').style.transform =
`translateY(${scroll*0.3}px)`;

document.querySelector('.h2').style.transform =
`translateY(${scroll*0.5}px)`;

document.querySelector('.h3').style.transform =
`translateY(${scroll*0.7}px)`;

});

document.addEventListener('DOMContentLoaded', () => {

    const slides = document.querySelectorAll('.review-slide');
    const prevBtn = document.querySelector('.review-prev');
    const nextBtn = document.querySelector('.review-next');

    let current = 0;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        slides[index].classList.add('active');
    }

    showSlide(0);

    nextBtn.addEventListener('click', () => {
        current = (current + 1) % slides.length;
        showSlide(current);
    });

    prevBtn.addEventListener('click', () => {
        current = (current - 1 + slides.length) % slides.length;
        showSlide(current);
    });

});
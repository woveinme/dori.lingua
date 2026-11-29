window.addEventListener('scroll', ()=>{

let scroll = window.pageYOffset;

document.querySelector('.h1').style.transform =
`translateY(${scroll*0.3}px)`;

document.querySelector('.h2').style.transform =
`translateY(${scroll*0.5}px)`;

document.querySelector('.h3').style.transform =
`translateY(${scroll*0.7}px)`;

});

const slides = document.querySelectorAll('.review-slide');
const dots = document.querySelectorAll('.dot');

    let current = 0;

const prevBtn = document.querySelector('.review-prev');
const nextBtn = document.querySelector('.review-next');

if (slides.length) {

    setInterval(() => {

        slides[current].classList.remove('active');
        dots[current].classList.remove('active');

        current++;

        if (current >= slides.length) {
            current = 0;
        }

        slides[current].classList.add('active');
        dots[current].classList.add('active');

    }, 5000);

}
document.querySelectorAll(".item").forEach(item => {
    item.addEventListener("click", () => {
        item.classList.toggle("active");
    });
});


function showReview(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');

    current = index;

    slides[current].classList.add('active');
    dots[current].classList.add('active');
}

nextBtn.addEventListener('click', () => {
    let next = (current + 1) % slides.length;
    showReview(next);
});

prevBtn.addEventListener('click', () => {
    let prev = (current - 1 + slides.length) % slides.length;
    showReview(prev);
});
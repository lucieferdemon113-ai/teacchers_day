// Slideshow functionality
let slideIndex = 0;
const slides = document.querySelectorAll('.slide');

function showSlides() {
    slides.forEach((slide, i) => {
        slide.classList.remove('active');
    });
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1; }
    slides[slideIndex - 1].classList.add('active');
    setTimeout(showSlides, 3000); // Change every 3 seconds
}
showSlides();

// Greeting functionality
function showGreeting() {
    const name = document.getElementById('nameInput').value.trim();
    const message = document.getElementById('greetingMessage');

    if (name) {
        message.innerText = Happy Teachers' Day from ${name}! 🎉;
    } else {
        message.innerText = Please enter your name to send a greeting.;
    }
}
// Animasi muncul saat scroll ke bawah
function revealOnScroll() {
  const elements = document.querySelectorAll('.animate');
  const windowHeight = window.innerHeight;

  elements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 80) {
      el.classList.add('show');
    }
  });
}

// Reveal on load & on scroll
window.addEventListener('DOMContentLoaded', revealOnScroll);
window.addEventListener('scroll', revealOnScroll);

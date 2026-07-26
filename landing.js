// Smooth fade-in on scroll
const fadeElements = document.querySelectorAll('.feature-box');

window.addEventListener('scroll', () => {
  fadeElements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.style.opacity = 1;
      el.style.transform = 'translateY(0)';
    }
  });
});

// Add navigation to feature buttons
document.querySelectorAll('.feature-box').forEach(box => {
  box.querySelector('.feature-btn').addEventListener('click', () => {
    const link = box.getAttribute('data-link');
    window.location.href = link;
  });
});

// Initialize fade style
fadeElements.forEach(el => {
  el.style.opacity = 0;
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'all 0.8s ease';
});

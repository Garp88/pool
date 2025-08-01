// Script for the website

// Toggle mobile menu
const mobileMenuBtn = document.getElementById('menu-btn');
const navLinks = document.querySelector('.nav-links');
if (mobileMenuBtn && navLinks) {
  mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });
  document.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
      navLinks.classList.remove('show');
    }
  });
}

// Smooth scrolling to anchor links with offset for header
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});
document.addEventListener('DOMContentLoaded', function() {
    const waterfallArea = document.querySelector('.waterfall-area');
    const infoBox = document.createElement('div');
    infoBox.className = 'info-box';
    infoBox.innerHTML = 'Waterfall Feature: Add your custom info here about the waterfall, such as its design benefits or maintenance tips.';
    document.querySelector('.hero').appendChild(infoBox);

    waterfallArea.addEventListener('click', function() {
        infoBox.style.display = infoBox.style.display === 'block' ? 'none' : 'block';
    });

    // Close info box when clicking outside
    document.addEventListener('click', function(event) {
        if (!waterfallArea.contains(event.target) && !infoBox.contains(event.target)) {
            infoBox.style.display = 'none';
        }
    });
});
function openLightbox(imageSrc, caption) {
    // Add your lightbox logic here
    console.log(`Opening lightbox with ${imageSrc} and caption ${caption}`);
    // Example: Create a modal with the image and caption
}
// Add scrolled class to header on scroll
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  if (header) {
    header.classList.toggle('scrolled', window.pageYOffset > 0);
  }
});

// Simple lightbox for gallery images
function openLightbox(src, title) {
  const overlay = document.createElement('div');
  overlay.className = 'lightbox-overlay';
  overlay.innerHTML = `
    <div class="lightbox-content">
      <img src="${src}" alt="${title}">
      <h3>${title || ''}</h3>
      <button class="close-lightbox" aria-label="Close lightbox">&times;</button>
    </div>`;
  document.body.appendChild(overlay);
  overlay.querySelector('.close-lightbox').addEventListener('click', () => overlay.remove());
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.remove();
  });
}

// Attach lightbox to gallery images
document.querySelectorAll('.gallery img').forEach(img => {
  const title = img.getAttribute('alt') || '';
  img.addEventListener('click', () => openLightbox(img.src, title));
});

// Simple testimonial slider
const slider = document.getElementById('testimonial-slider');
if (slider) {
  const slides = slider.children;
  let index = 0;
  function showSlide(i) {
    for (let j = 0; j < slides.length; j++) {
      slides[j].classList.toggle('active', j === i);
    }
  }
  showSlide(index);
  setInterval(() => {
    index = (index + 1) % slides.length;
    showSlide(index);
  }, 5000);
}

// Typing effect for hero title (simple loop)
const heroTitle = document.getElementById("name");
const text = "Francis Robert Ebarsabal";
let index = 0;

// Keep full text as data attribute so CSS can reserve space
if (heroTitle) {
  heroTitle.setAttribute("data-full-text", text);
  heroTitle.textContent = "";
}

function typeEffect() {
  if (!heroTitle) return;

  heroTitle.textContent = text.substring(0, index + 1);
  index++;

  if (index === text.length) {
    // Pause at full text, then clear and restart
    setTimeout(() => {
      index = 0;
      heroTitle.textContent = "";
      setTimeout(typeEffect, 500);
    }, 1500);
  } else {
    setTimeout(typeEffect, 120);
  }
}

// Initialize typing effect
if (heroTitle) {
  setTimeout(typeEffect, 500);
}

// Navigation menu toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
  });
}

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
  });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offsetTop = target.offsetTop - 70; // Account for fixed navbar
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// Scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in').forEach(el => {
  observer.observe(el);
});

// Navbar background on scroll
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    navbar.style.background = 'rgba(18, 18, 18, 0.98)';
    navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.5)';
  } else {
    navbar.style.background = 'rgba(18, 18, 18, 0.95)';
    navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.3)';
  }
  
  lastScroll = currentScroll;
});

// Active navigation link highlighting
const sections = document.querySelectorAll('section[id]');

function highlightNavLink() {
  const scrollY = window.pageYOffset;

  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute('id');
    const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLink?.classList.add('active');
    } else {
      navLink?.classList.remove('active');
    }
  });
}

window.addEventListener('scroll', highlightNavLink);

// Add active state styling for nav links
const style = document.createElement('style');
style.textContent = `
  .nav-link.active {
    color: var(--primary-color);
  }
  .nav-link.active::after {
    width: 100%;
  }
`;
document.head.appendChild(style);

// Hide scroll indicator when scrolled
const scrollIndicator = document.querySelector('.scroll-indicator');
if (scrollIndicator) {
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 100) {
      scrollIndicator.style.opacity = '0';
      scrollIndicator.style.transition = 'opacity 0.3s ease';
    } else {
      scrollIndicator.style.opacity = '1';
    }
  });
}

// Add loading animation
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  setTimeout(() => {
    document.body.style.transition = 'opacity 0.5s ease';
    document.body.style.opacity = '1';
  }, 100);
});

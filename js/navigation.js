const header = document.querySelector('#site-header');

function handleHeaderScroll() {
  if (window.scrollY > 20) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

handleHeaderScroll();

window.addEventListener('scroll', handleHeaderScroll, {
  passive: true,
});

// Mobile Navigation

const menuToggle = document.querySelector('.navbar__toggle');
const navbarLinks = document.querySelector('#navbar-links');

function toggleMobileMenu() {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';

  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');

  navbarLinks.classList.toggle('is-open', !isOpen);
}

// Toggle menu on button click

menuToggle.addEventListener('click', toggleMobileMenu);

// Close menu when a navigation link is clicked

navbarLinks.querySelectorAll('.navbar__link').forEach((link) => {
  link.addEventListener('click', () => {
    navbarLinks.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
  });
});

// Close menu when Escape is pressed

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    const isMenuOpen = menuToggle.getAttribute('aria-expanded') === 'true';

    if (isMenuOpen) {
      navbarLinks.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation menu');

      menuToggle.focus();
    }
  }
});

// Close menu when clicking outside the navigation

document.addEventListener('click', (event) => {
  const isMenuOpen = menuToggle.getAttribute('aria-expanded') === 'true';

  const clickedInsideNavigation =
    navbarLinks.contains(event.target) || menuToggle.contains(event.target);

  if (isMenuOpen && !clickedInsideNavigation) {
    navbarLinks.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
  }
});

// Active Navigation Indicator
const sections = document.querySelectorAll('section[id]');
const navigationLinks = document.querySelectorAll('.navbar__link');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navigationLinks.forEach((link) => {
          const isActive = link.getAttribute('href') === `#${entry.target.id}`;

          link.classList.toggle('active', isActive);

          if (isActive) {
            link.setAttribute('aria-current', 'page');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      }
    });
  },
  {
    rootMargin: '-30% 0px -60% 0px',
  }
);

sections.forEach((section) => {
  sectionObserver.observe(section);
});

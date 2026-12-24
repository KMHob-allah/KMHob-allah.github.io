import './navigation.js';
import './theme.js';
import './language.js';
import './animations.js';

// Dynamic Copyright Year
const currentYear = document.querySelector('#current-year');

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

const themeToggle = document.querySelector('.navbar__theme');
const rootElement = document.documentElement;
const themeMeta = document.querySelector('meta[name="theme-color"]');

const THEME_STORAGE_KEY = 'portfolio-theme';

function applyTheme(theme) {
  rootElement.setAttribute('data-theme', theme);

  const isDark = theme === 'dark';

  // Update the theme button
  themeToggle.textContent = isDark ? 'Light' : 'Dark';

  themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');

  // Update browser theme color
  if (themeMeta) {
    themeMeta.setAttribute('content', isDark ? '#080A0F' : '#F8FAFC');
  }
}

// Restore saved theme or use Dark Mode by default
const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
const initialTheme = savedTheme === 'light' ? 'light' : 'dark';

applyTheme(initialTheme);

// Toggle theme
themeToggle.addEventListener('click', () => {
  const currentTheme = rootElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

  applyTheme(newTheme);
  localStorage.setItem(THEME_STORAGE_KEY, newTheme);
});

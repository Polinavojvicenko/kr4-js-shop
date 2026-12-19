document.addEventListener('DOMContentLoaded', () => {
  initCatalog();
  initPopular();
  initModal();
  initValidation();
  updateCartCount();
  updateCartPage();
  initProductPage();
  initDesktopNav();
});

function initDesktopNav() {
  const details = document.querySelector('.site-nav__details');
  if (!details) return;

  if (window.matchMedia('(min-width: 768px)').matches) {
    details.open = true;
  }
}

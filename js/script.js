const hamMenu = document.querySelector('.ham-menu');
const navbar = document.querySelector('.header__nav');

hamMenu.addEventListener('click', () => {
  hamMenu.classList.toggle('active');
  navbar.classList.toggle('active');
});

window.addEventListener('scroll', () => {
  hamMenu.classList.remove('active');
  navbar.classList.remove('active');
});
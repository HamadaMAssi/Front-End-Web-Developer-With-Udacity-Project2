const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.navbar');

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  navLinks.classList.toggle('active');
});

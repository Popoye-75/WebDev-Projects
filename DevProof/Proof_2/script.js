const burgerBtn = document.getElementById('burger');
const navMenu = document.getElementById('navmenu'); // target the menu, not the button
let isVisible = false;

burgerBtn.addEventListener('click', () => {
  isVisible = !isVisible;
  navMenu.style.display = isVisible ? 'flex' : 'none';
});

const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
const form = document.querySelector('#consulta');
if (form) {
  const service = new URLSearchParams(location.search).get('servicio');
  if (/^[0-5]$/.test(service)) form.elements.servicio.selectedIndex = Number(service) + 1;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const message = 'Hola Adrián, soy ' + data.get('nombre') + '. Quiero un presupuesto en ' + data.get('localidad') + '.\nServicio: ' + data.get('servicio') + '\n' + data.get('detalle');
    location.href = 'https://wa.me/5491127387693?text=' + encodeURIComponent(message);
  });
}
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('seen');
      observer.unobserve(entry.target);
    }
  }));
  document.querySelectorAll('.tiles, article, form').forEach(element => observer.observe(element));
}

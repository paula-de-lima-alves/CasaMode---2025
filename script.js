// small helpers: menu toggle, year, contact handler
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('mainNav');
  const btn = document.getElementById('navToggle');
  if(btn){
    btn.addEventListener('click', () => nav.classList.toggle('show'));
  }
  const y = document.getElementById('year');
  if(y) y.textContent = new Date().getFullYear();
});

function handleContact(e){
  e.preventDefault();
  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const mensagem = document.getElementById('mensagem').value.trim();
  const status = document.getElementById('contactStatus');
  if(!nome || !email || !mensagem){ status.textContent = 'Preencha todos os campos.'; return false; }
  // Como este projeto é estático, vamos simular envio:
  status.textContent = 'Mensagem enviada! (Simulação — site estático)';
  document.getElementById('contactForm').reset();
  return false;
}

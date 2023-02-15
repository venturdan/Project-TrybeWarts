// Seletores

 const button = document.querySelector('#button-submit');
const email = document.querySelector('#email');
const password = document.querySelector('#password');
const formLogin = document.querySelector('#trybewarts-login');
const submitBtn = document.querySelector('#submit-btn')

// função para aparecer o alerta
button.addEventListener('click', (event) => {
  event.preventDefault();
  const emailValue = email.value;
  const passwordValue = password.value;

  if (emailValue === 'tryber@teste.com' && passwordValue === '123456') {
    alert('Olá, Tryber!');
  } else {
    alert('Email ou senha inválidos.');
  }
});

agreement.onchange = function() {
  if (agreement.checked) {
    submitBtn.disabled = false; 
  } else {
    submitBtn.disabled = true;
  }
}
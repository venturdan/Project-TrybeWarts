// Seletoress

const button = document.querySelector('#button-submit');
const email = document.querySelector('#email');
const password = document.querySelector('#password');
const submitBtn = document.querySelector('#submit-btn');
const agreement = document.querySelector('#agreement');
const textArea = document.querySelector('#textarea');
const counter = document.querySelector('#counter');
const maxLength = 500;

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

// Função para habilitar o botão quando marcar a caixa
agreement.onchange = function () {
  if (agreement.checked) {
    submitBtn.disabled = false;
  } else {
    submitBtn.disabled = true;
  }
};

// Função para contador de caracteres

function characterCounter() {
  const line = textArea.value.length;
  const chars = maxLength - line;
  counter.textContent = chars;
}

characterCounter();

textArea.addEventListener('input', () => {
  characterCounter();
});

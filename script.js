let cart = [];

function addToCart(product) {
  cart.push(product);
  document.getElementById('cartText').textContent =
    'Productos agregados: ' + cart.join(', ');
}

function login(event) {
  event.preventDefault();

  const email = document.getElementById('email').value;
  const message = document.getElementById('loginMessage');

  message.style.display = 'block';
  message.className = 'alert alert-success mt-3';
  message.textContent = 'Sesión iniciada correctamente como: ' + email;
}

function logout() {
  const message = document.getElementById('loginMessage');

  document.getElementById('email').value = '';
  document.getElementById('password').value = '';

  message.style.display = 'block';
  message.className = 'alert alert-secondary mt-3';
  message.textContent = 'Sesión cerrada correctamente.';
}

function sendSurvey(event) {
  event.preventDefault();

  const name = document.getElementById('nombreEncuesta').value;
  const message = document.getElementById('surveyMessage');

  message.style.display = 'block';
  message.className = 'alert alert-info mt-3';
  message.textContent = 'Gracias por responder la encuesta, ' + name + '.';
}
function probarAPI() {
  fetch('http://localhost:8080/productos')
    .then(response => response.json())
    .then(data => {
      document.getElementById('apiResultado').textContent =
        JSON.stringify(data, null, 2);
    })
    .catch(error => {
      document.getElementById('apiResultado').textContent =
        'Error al conectar con la API REST de Hydrosyn';
    });
}

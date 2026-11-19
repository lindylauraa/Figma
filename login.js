const loginForm = document.getElementById('loginForm');

loginForm?.addEventListener('submit', function (event) {
  event.preventDefault();

  localStorage.setItem('isLoggedIn', 'true');
  window.location.href = 'landing.html';
});
function fitCanvas() {
  const scaleEl = document.getElementById('canvasScale');
  const baseWidth = 1440;
  const baseHeight = 1024;

  const scale = Math.min(
    window.innerWidth / baseWidth,
    window.innerHeight / baseHeight,
    1
  );

  if (scaleEl) {
    scaleEl.style.transform = `scale(${scale})`;
  }
}

window.addEventListener('resize', fitCanvas);
fitCanvas();

const signupForm = document.getElementById('signupForm');

signupForm?.addEventListener('submit', function (event) {
  event.preventDefault();

  const nameVal = document.getElementById('name')?.value.trim() || '';
  const emailVal = document.getElementById('email')?.value.trim() || '';
  const passVal = document.getElementById('password')?.value || '';

  localStorage.setItem(
    'registeredUser',
    JSON.stringify({ name: nameVal, username: nameVal, email: emailVal, password: passVal })
  );

  window.location.href = 'login.html';
});
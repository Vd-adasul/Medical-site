// Login validation
function validateLogin(event) {
  event.preventDefault();

  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();
  const errorMsg = document.getElementById('error-msg');

  const correctEmail = "user@example.com";
  const correctPassword = "1234";

  if (email === correctEmail && password === correctPassword) {
    window.location.href = "index.html"; // Redirect to main app
  } else {
    errorMsg.style.display = "block";
    errorMsg.textContent = "Invalid email or password!";
  }
}

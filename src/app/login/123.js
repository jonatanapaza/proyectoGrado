document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const message = document.getElementById('message');

    const validUser = "jonatan";
    const validPass = "123";

    if(username === validUser && password === validPass) {
        message.style.color = "green";
        message.textContent = "¡Ingreso exitoso!";
    } else {
        message.style.color = "red";
        message.textContent = "Usuario o contraseña incorrectos";
    }
});

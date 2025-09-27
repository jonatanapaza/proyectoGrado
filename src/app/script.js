const loginForm = document.getElementById('loginForm');
const message = document.getElementById('message');

// Usuario y contraseña simulados
const users = [
    { username: "admin", password: "1234" },
    { username: "usuario1", password: "abcd" }
];

loginForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    const user = users.find(u => u.username === username && u.password === password);

    if(user) {
        message.style.color = "lime";
        message.textContent = "¡Ingreso exitoso!";
        setTimeout(() => {
            alert(`Bienvenido ${username}`);
            loginForm.reset();
            message.textContent = "";
        }, 500);
    } else {
        message.style.color = "red";
        message.textContent = "Usuario o contraseña incorrectos";
    }
});

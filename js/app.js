// Inicializa los usuarios base en localStorage al cargar la página
document.addEventListener("DOMContentLoaded", () => {
    if (!localStorage.getItem("usuarios")) {
        const usuariosIniciales = [
            { nombre: "Administrador UTS", email: "admin@uts.edu.co", password: "123", rol: "admin" },
            { nombre: "Edison Diaz", email: "user@uts.edu.co", password: "123", rol: "user" }
        ];
        localStorage.setItem("usuarios", JSON.stringify(usuariosIniciales));
    }

    // Registra un nuevo usuario y lo guarda en el arreglo de localStorage
    const registerForm = document.getElementById("formRegistro");
    if (registerForm) {
        registerForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const nombre = document.getElementById("regNombre").value.trim();
            const email = document.getElementById("regEmail").value.trim();
            const password = document.getElementById("regPassword").value;
            const rol = document.getElementById("regRol").value;

            let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

            const existe = usuarios.some(u => u.email === email);
            if (existe) {
                alert("Este correo ya está registrado.");
                return;
            }

            usuarios.push({ nombre, email, password, rol });
            localStorage.setItem("usuarios", JSON.stringify(usuarios));

            alert("Registro exitoso. Ahora puedes iniciar sesión.");
            registerForm.reset();
        });
    }

    // Valida credenciales en el login y redirige al panel principal
    const loginForm = document.getElementById("formLogin");
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const emailInput = document.getElementById("loginEmail").value.trim();
            const passwordInput = document.getElementById("loginPassword").value;

            const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
            const usuarioValido = usuarios.find(u => u.email === emailInput && u.password === passwordInput);

            if (usuarioValido) {
                localStorage.setItem("usuarioLogueado", JSON.stringify(usuarioValido));
                alert(`Bienvenido, ${usuarioValido.nombre}.`);
                window.location.href = "dashboard.html";
            } else {
                alert("Correo o contraseña incorrectos.");
            }
        });
    }
});
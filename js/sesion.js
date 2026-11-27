// Verifica sesión activa y cierra sesión cuando corresponde
document.addEventListener("DOMContentLoaded", () => {
    const usuario = JSON.parse(localStorage.getItem("usuarioLogueado"));
    if (!usuario) {
        window.location.href = "index.html";
        return;
    }

    document.getElementById("infoUsuario").textContent = `${usuario.nombre} - ${usuario.rol}`;
    mostrarHora();
    setInterval(mostrarHora, 1000);
    armarMenu(usuario.rol);
    if (typeof inicializarArticulos === "function") {
        inicializarArticulos();
    }
    verSeccion("inicio");
});

// Cierra sesión y vuelve al inicio de sesión
function cerrarSesion() {
    localStorage.removeItem("usuarioLogueado");
    alert("Has salido del sistema. ¡Hasta luego!");
    window.location.href = "index.html";
}

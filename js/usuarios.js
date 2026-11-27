// Cambia la contraseña del usuario activo y gestiona el CRUD de usuarios
function guardarClave() {
    const actualInput = document.getElementById("claveActual").value.trim();
    const nueva = document.getElementById("claveNueva").value.trim();
    const actual = JSON.parse(localStorage.getItem("usuarioLogueado"));
    let lista = JSON.parse(localStorage.getItem("usuarios")) || [];

    if (!actualInput || !nueva) {
        alert("Completa la contraseña actual y la nueva.");
        return;
    }

    if (actualInput !== actual.password) {
        alert("La contraseña actual no es correcta.");
        return;
    }

    lista = lista.map(u => u.email === actual.email ? { ...u, password: nueva } : u);
    localStorage.setItem("usuarios", JSON.stringify(lista));
    localStorage.setItem("usuarioLogueado", JSON.stringify({ ...actual, password: nueva }));

    alert(`Contraseña actualizada para ${actual.nombre}.`);
    document.getElementById("claveActual").value = "";
    document.getElementById("claveNueva").value = "";
}

// Lista usuarios y sincroniza con Fetch
function listarUsuariosFetch() {
    obtenerUsuariosApi(1).then(() => {
        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        let filas = usuarios.map((u, i) => `
            <tr>
                <td>${u.nombre}</td>
                <td>${u.email}</td>
                <td>${u.rol}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="editarUsuarioFetch(${i})">Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="eliminarUsuarioFetch(${i})">Eliminar</button>
                </td>
            </tr>
        `).join("");

        document.getElementById("tablaUsuarios").innerHTML = `
            <table class="table table-bordered bg-white">
                <thead><tr><th>Nombre</th><th>Correo</th><th>Rol</th><th>Acciones</th></tr></thead>
                <tbody>${filas}</tbody>
            </table>
        `;
    });
}

// Crea un usuario nuevo mediante Fetch y localStorage
function crearUsuarioFetch() {
    const nombre = document.getElementById("crudNombre").value.trim();
    const email = document.getElementById("crudEmail").value.trim();
    const password = document.getElementById("crudPassword").value.trim();
    const rol = document.getElementById("crudRol").value;

    if (!nombre || !email || !password) {
        alert("Completa todos los campos.");
        return;
    }

    crearUsuarioApi({ nombre, email, password, rol }).then(() => {
        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        usuarios.push({ nombre, email, password, rol });
        localStorage.setItem("usuarios", JSON.stringify(usuarios));
        document.getElementById("crudNombre").value = "";
        document.getElementById("crudEmail").value = "";
        document.getElementById("crudPassword").value = "";
        listarUsuariosFetch();
    });
}

// Edita un usuario existente mediante Fetch y localStorage
function editarUsuarioFetch(indice) {
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const actual = usuarios[indice];
    const nuevoNombre = prompt("Nuevo nombre:", actual.nombre);
    const nuevoRol = prompt("Nuevo rol (admin o user):", actual.rol);

    if (!nuevoNombre || !nuevoRol) return;

    actualizarUsuarioApi(indice + 1, { ...actual, nombre: nuevoNombre, rol: nuevoRol }).then(() => {
        usuarios[indice] = { ...actual, nombre: nuevoNombre, rol: nuevoRol };
        localStorage.setItem("usuarios", JSON.stringify(usuarios));
        listarUsuariosFetch();
    });
}

// Elimina un usuario mediante Fetch y localStorage
function eliminarUsuarioFetch(indice) {
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const eliminado = usuarios[indice];

    eliminarUsuarioApi(indice + 1).then(() => {
        usuarios.splice(indice, 1);
        localStorage.setItem("usuarios", JSON.stringify(usuarios));

        if (eliminado && typeof obtenerSuscripciones === "function" && typeof guardarSuscripciones === "function") {
            guardarSuscripciones(obtenerSuscripciones().filter(s => s.email !== eliminado.email));
        }

        listarUsuariosFetch();
    });
}
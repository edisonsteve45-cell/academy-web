/**
 * Módulo de integración con API REST pública (JSONPlaceholder) para AcademyWeb.
 * Endpoint base: https://jsonplaceholder.typicode.com/users
 * Cubre operaciones GET, POST, PUT y DELETE para pruebas y gestión de usuarios.
 */

/**
 * Carga y renderiza en pantalla una lista limitada de usuarios obtenidos desde la API REST.
 * Consume `obtenerUsuariosApi(3)` e inyecta el nombre y correo de cada usuario
 * dentro del contenedor con id `datosApi`.
 *
 * @returns {void}
 */
function cargarApi() {
    obtenerUsuariosApi(3).then(datos => {
        document.getElementById("datosApi").innerHTML = datos.map(d => `<p>${d.name} - ${d.email}</p>`).join("");
    });
}

/**
 * Obtiene un listado de usuarios desde JSONPlaceholder mediante una petición HTTP GET.
 *
 * @param {number} [limite=3] - Cantidad máxima de registros a solicitar mediante `_limit`.
 * @returns {Promise<Array<Object>>} Promesa que resuelve con el arreglo JSON de usuarios.
 */
function obtenerUsuariosApi(limite = 3) {
    return fetch(`https://jsonplaceholder.typicode.com/users?_limit=${limite}`).then(res => res.json());
}

/**
 * Envía un nuevo objeto de usuario a JSONPlaceholder mediante una petición HTTP POST.
 *
 * @param {Object} usuario - Datos del usuario a crear (por ejemplo, nombre y correo).
 * @returns {Promise<Object>} Promesa que resuelve con la respuesta JSON de la API (incluye un `id` simulado).
 */
function crearUsuarioApi(usuario) {
    return fetch("https://jsonplaceholder.typicode.com/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(usuario)
    }).then(res => res.json());
}

/**
 * Actualiza los datos de un usuario existente en JSONPlaceholder mediante una petición HTTP PUT.
 *
 * @param {number|string} id - Identificador del usuario que se desea actualizar.
 * @param {Object} usuario - Objeto con los campos actualizados del usuario.
 * @returns {Promise<Object>} Promesa que resuelve con el recurso actualizado en formato JSON.
 */
function actualizarUsuarioApi(id, usuario) {
    return fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(usuario)
    }).then(res => res.json());
}

/**
 * Solicita la eliminación de un usuario en JSONPlaceholder mediante una petición HTTP DELETE.
 *
 * @param {number|string} id - Identificador del usuario a eliminar.
 * @returns {Promise<Response>} Promesa que resuelve con el objeto `Response` de `fetch`.
 */
function eliminarUsuarioApi(id) {
    return fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
        method: "DELETE"
    });
}
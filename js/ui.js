// Actualiza el reloj y construye el menú según el rol
function mostrarHora() {
    const fecha = new Date();
    document.getElementById("reloj").textContent = fecha.toLocaleString();
}

// Construye las opciones del menú según el rol del usuario
function armarMenu(rol) {
    const menu = document.getElementById("menuDinamico");
    let opciones = `
        <li class="nav-item"><a class="nav-link" href="#" onclick="verSeccion('inicio')">Inicio</a></li>
        <li class="nav-item"><a class="nav-link" href="#" onclick="verSeccion('password')">Contraseña</a></li>
    `;

    if (rol === "admin") {
        opciones = `
            <li class="nav-item"><a class="nav-link" href="#" onclick="verSeccion('inicio')">Inicio</a></li>
            <li class="nav-item"><a class="nav-link" href="#" onclick="verSeccion('apirest')">APIREST</a></li>
            <li class="nav-item"><a class="nav-link" href="#" onclick="verSeccion('articulos')">Artículos</a></li>
            <li class="nav-item"><a class="nav-link" href="#" onclick="verSeccion('suscripciones')">Suscripciones</a></li>
            <li class="nav-item"><a class="nav-link" href="#" onclick="verSeccion('configuracion')">Configuración</a></li>
            <li class="nav-item"><a class="nav-link" href="#" onclick="verSeccion('password')">Contraseña</a></li>
        `;
    }

    menu.innerHTML = opciones;
}

// Renderiza la sección activa en el contenedor principal
function verSeccion(seccion) {
    const panel = document.getElementById("contenidoPrincipal");
    const actual = JSON.parse(localStorage.getItem("usuarioLogueado"));

    if (seccion === "inicio") {
        panel.innerHTML = `
            <div class="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
                <div>
                    <h3 class="mb-1">Inicio - AcademyWeb</h3>
                    <p class="text-muted mb-0">Haz clic en cualquier curso para ver detalles, suscribirte o marcarlo como completado.</p>
                </div>
                <span class="badge bg-info text-dark">Catálogo interactivo</span>
            </div>
            <div id="tarjetasInicio" class="row g-3"></div>
        `;
        renderizarTarjetasInicio();
    } else if (seccion === "apirest") {
        panel.innerHTML = `
            <h3>APIREST</h3>
            <button class="btn btn-primary btn-sm mb-2" onclick="cargarApi()">Consultar API</button>
            <div id="datosApi"></div>
        `;
    } else if (seccion === "articulos") {
        panel.innerHTML = `
            <h3>Artículos - AcademyWeb</h3>
            <div class="row g-2 mb-3 align-items-end" style="max-width: 950px;">
                <div class="col-md-3">
                    <label class="form-label small text-muted mb-1">Título</label>
                    <input type="text" id="artTitulo" class="form-control" placeholder="Nombre del curso">
                </div>
                <div class="col-md-3">
                    <label class="form-label small text-muted mb-1">Descripción</label>
                    <input type="text" id="artContenido" class="form-control" placeholder="Resumen del curso">
                </div>
                <div class="col-md-2">
                    <label class="form-label small text-muted mb-1">Imagen predefinida</label>
                    <select id="artImagen" class="form-select">
                        <option value="imagenes/curso-general.png">Curso general</option>
                        <option value="imagenes/html-bootstrap.png">HTML / Bootstrap</option>
                        <option value="imagenes/javascript-dom.png">JavaScript / DOM</option>
                        <option value="imagenes/api-rest.png">API REST / Fetch</option>
                    </select>
                </div>
                <div class="col-md-2">
                    <label class="form-label small text-muted mb-1">O subir propia</label>
                    <input type="file" id="artImagenArchivo" class="form-control" accept="image/*">
                </div>
                <div class="col-md-2">
                    <button class="btn btn-success w-100" onclick="agregarArticulo()">Agregar</button>
                </div>
            </div>
            <div id="listaArticulos"></div>
        `;
        listarArticulos();
    } else if (seccion === "suscripciones") {
        const suscripciones = typeof obtenerSuscripciones === "function" ? obtenerSuscripciones() : [];
        const filas = suscripciones.length
            ? suscripciones.map(s => `
                <tr>
                    <td>${s.nombre}</td>
                    <td>${s.email}</td>
                    <td><span class="badge bg-info text-dark">${s.tituloCurso}</span></td>
                    <td>${s.fecha || "-"}</td>
                </tr>
            `).join("")
            : `<tr><td colspan="4" class="text-center text-muted">No hay usuarios suscritos a ningún curso.</td></tr>`;

        panel.innerHTML = `
            <h3>Suscripciones a Cursos</h3>
            <div class="table-responsive">
                <table class="table table-bordered bg-white align-middle">
                    <thead class="table-light">
                        <tr>
                            <th>Usuario</th>
                            <th>Correo</th>
                            <th>Curso</th>
                            <th>Fecha</th>
                        </tr>
                    </thead>
                    <tbody>${filas}</tbody>
                </table>
            </div>
        `;
    } else if (seccion === "configuracion") {
        panel.innerHTML = `
            <h3>Configuración - CRUD de Usuarios</h3>
            <div class="row g-2 mb-3" style="max-width: 750px;">
                <div class="col-md-3">
                    <input type="text" id="crudNombre" class="form-control" placeholder="Nombre">
                </div>
                <div class="col-md-3">
                    <input type="email" id="crudEmail" class="form-control" placeholder="Correo">
                </div>
                <div class="col-md-2">
                    <input type="password" id="crudPassword" class="form-control" placeholder="Clave">
                </div>
                <div class="col-md-2">
                    <select id="crudRol" class="form-select">
                        <option value="user">user</option>
                        <option value="admin">admin</option>
                    </select>
                </div>
                <div class="col-md-2">
                    <button class="btn btn-success w-100" onclick="crearUsuarioFetch()">Crear</button>
                </div>
            </div>
            <button class="btn btn-outline-primary btn-sm mb-3" onclick="listarUsuariosFetch()">Actualizar Lista (Fetch)</button>
            <div id="tablaUsuarios"></div>
        `;
        listarUsuariosFetch();
    } else if (seccion === "password") {
        panel.innerHTML = `
            <h3>Cambiar Contraseña</h3>
            <p class="text-muted mb-3">Vas a cambiar la clave de tu sesión actual: <strong>${actual.nombre}</strong> (${actual.email})</p>
            <div style="max-width: 320px;">
                <input type="password" id="claveActual" class="form-control mb-2" placeholder="Contraseña actual">
                <input type="password" id="claveNueva" class="form-control mb-2" placeholder="Nueva contraseña">
                <button class="btn btn-success btn-sm" onclick="guardarClave()">Guardar nueva contraseña</button>
            </div>
        `;
    }
}
// Inicializa el catálogo base de cursos en localStorage
function inicializarArticulos() {
    if (!localStorage.getItem("articulos")) {
        const articulosIniciales = [
            {
                titulo: "HTML5 y Bootstrap 5",
                nivel: "Frontend Web",
                imagen: "imagenes/html-bootstrap.png",
                contenido: "Estructura semántica, grillas responsivas y componentes visuales listos para producción."
            },
            {
                titulo: "JavaScript: DOM y localStorage",
                nivel: "JavaScript",
                imagen: "imagenes/javascript-dom.png",
                contenido: "Eventos, manipulación dinámica de vistas y persistencia de datos en el navegador."
            },
            {
                titulo: "Consumo de API REST con Fetch",
                nivel: "APIs REST",
                imagen: "imagenes/api-rest.png",
                contenido: "Peticiones HTTP asíncronas, manejo de respuestas JSON e integración con operaciones CRUD."
            }
        ];
        localStorage.setItem("articulos", JSON.stringify(articulosIniciales));
    }
}

// Devuelve ícono, color y etiqueta según el tema o título del curso
function obtenerEstiloCurso(curso) {
    const texto = `${curso.tema || ""} ${curso.titulo || ""} ${curso.imagen || ""}`.toLowerCase();
    const nivelLimpio = curso.nivel && curso.nivel !== "Curso" ? curso.nivel : "";

    if (texto.includes("html") || texto.includes("bootstrap") || texto.includes("css")) {
        return {
            icono: "bi-filetype-html",
            color: "text-danger",
            etiqueta: nivelLimpio || "Frontend Web"
        };
    }
    if (texto.includes("javascript") || texto.includes("js") || texto.includes("dom")) {
        return {
            icono: "bi-filetype-js",
            color: "text-warning",
            etiqueta: nivelLimpio || "JavaScript"
        };
    }
    if (texto.includes("api") || texto.includes("rest") || texto.includes("fetch") || texto.includes("json")) {
        return {
            icono: "bi-braces",
            color: "text-primary",
            etiqueta: nivelLimpio || "APIs REST"
        };
    }
    return {
        icono: "bi-code-square",
        color: "text-success",
        etiqueta: nivelLimpio || "Módulo académico"
    };
}

// Obtiene el arreglo de suscripciones desde localStorage
function obtenerSuscripciones() {
    return JSON.parse(localStorage.getItem("suscripciones")) || [];
}

// Guarda el arreglo de suscripciones en localStorage
function guardarSuscripciones(lista) {
    localStorage.setItem("suscripciones", JSON.stringify(lista));
}

// Verifica si el usuario actual está suscrito a un curso por título
function estaSuscritoCurso(tituloCurso, emailUsuario) {
    if (!emailUsuario) return false;
    return obtenerSuscripciones().some(
        s => s.tituloCurso === tituloCurso && s.email === emailUsuario
    );
}

// Suscribe o desuscribe al usuario actual de un curso
function alternarSuscripcionCurso(tituloCurso, indice) {
    const usuario = JSON.parse(localStorage.getItem("usuarioLogueado"));
    if (!usuario) return;

    let lista = obtenerSuscripciones();
    const pos = lista.findIndex(
        s => s.tituloCurso === tituloCurso && s.email === usuario.email
    );

    if (pos !== -1) {
        lista.splice(pos, 1);
    } else {
        lista.push({
            tituloCurso,
            email: usuario.email,
            nombre: usuario.nombre,
            fecha: new Date().toLocaleDateString()
        });
    }

    guardarSuscripciones(lista);
    renderizarTarjetasInicio();
    if (typeof indice === "number") {
        abrirDetalleCurso(indice);
    }
}

// Dibuja los cursos como tarjetas interactivas en Inicio
function renderizarTarjetasInicio() {
    const articulos = JSON.parse(localStorage.getItem("articulos")) || [];
    const completados = JSON.parse(localStorage.getItem("cursosCompletados")) || [];
    const usuario = JSON.parse(localStorage.getItem("usuarioLogueado"));
    const contenedor = document.getElementById("tarjetasInicio");

    if (articulos.length === 0) {
        contenedor.innerHTML = `<p class="text-muted">No hay cursos disponibles por el momento.</p>`;
        return;
    }

    contenedor.innerHTML = articulos.map((curso, indice) => {
        const estilo = obtenerEstiloCurso(curso);
        const estaCompletado = completados.includes(curso.titulo);
        const estaSuscrito = usuario ? estaSuscritoCurso(curso.titulo, usuario.email) : false;
        const rutaImagen = curso.imagen || "imagenes/curso-general.png";

        return `
            <div class="col-md-6 col-lg-4">
                <div class="card h-100 shadow-sm border overflow-hidden" style="cursor: pointer;" onclick="abrirDetalleCurso(${indice})">
                    <img src="${rutaImagen}" alt="${curso.titulo}" class="card-img-top" style="height: 150px; object-fit: cover;" onerror="this.style.display='none'">
                    <div class="card-body d-flex flex-column justify-content-between">
                        <div>
                            <div class="d-flex justify-content-between align-items-center mb-2 gap-1 flex-wrap">
                                <span class="d-inline-flex align-items-center gap-1 small fw-semibold ${estilo.color}">
                                    <i class="bi ${estilo.icono}"></i> ${estilo.etiqueta}
                                </span>
                                <div class="d-flex gap-1">
                                    ${estaSuscrito ? `<span class="badge bg-info text-dark">Suscrito</span>` : ""}
                                    <span class="badge ${estaCompletado ? "bg-success" : "bg-secondary-subtle text-dark"}">
                                        ${estaCompletado ? "Completado" : "Disponible"}
                                    </span>
                                </div>
                            </div>
                            <h5 class="card-title fw-bold">${curso.titulo}</h5>
                            <p class="card-text text-secondary small">${curso.contenido}</p>
                        </div>
                        <div class="pt-3 mt-3 border-top d-flex justify-content-between align-items-center small text-primary fw-semibold">
                            <span>Ver curso</span>
                            <i class="bi bi-arrow-right-circle"></i>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

// Abre el modal con el detalle del curso seleccionado
function abrirDetalleCurso(indice) {
    const articulos = JSON.parse(localStorage.getItem("articulos")) || [];
    const curso = articulos[indice];
    if (!curso) return;

    const estilo = obtenerEstiloCurso(curso);
    const completados = JSON.parse(localStorage.getItem("cursosCompletados")) || [];
    const estaCompletado = completados.includes(curso.titulo);
    const usuario = JSON.parse(localStorage.getItem("usuarioLogueado"));
    const estaSuscrito = usuario ? estaSuscritoCurso(curso.titulo, usuario.email) : false;
    const rutaImagen = curso.imagen || "imagenes/curso-general.png";
    const tituloEscapado = curso.titulo.replace(/'/g, "\\'");

    document.getElementById("modalCursoTitulo").innerHTML = `
        <i class="bi ${estilo.icono} ${estilo.color}"></i>
        <span>${curso.titulo}</span>
    `;
    document.getElementById("modalCursoCuerpo").innerHTML = `
        <img src="${rutaImagen}" alt="${curso.titulo}" class="img-fluid rounded mb-3 w-100" style="max-height: 200px; object-fit: cover;" onerror="this.style.display='none'">
        <p class="mb-2">
            <span class="badge bg-primary me-1">${estilo.etiqueta}</span>
            <span class="badge ${estaSuscrito ? "bg-info text-dark" : "bg-light text-dark border"} me-1">${estaSuscrito ? "Suscrito" : "No suscrito"}</span>
            <span class="badge ${estaCompletado ? "bg-success" : "bg-secondary"}">${estaCompletado ? "Completado" : "Pendiente"}</span>
        </p>
        <p class="text-secondary mb-0">${curso.contenido}</p>
    `;
    document.getElementById("modalCursoPie").innerHTML = `
        <button type="button" class="btn ${estaSuscrito ? "btn-outline-danger" : "btn-primary"}" onclick="alternarSuscripcionCurso('${tituloEscapado}', ${indice})">
            <i class="bi ${estaSuscrito ? "bi-x-circle" : "bi-plus-circle"}"></i>
            ${estaSuscrito ? "Desuscribirse" : "Suscribirse"}
        </button>
        <button type="button" class="btn ${estaCompletado ? "btn-outline-secondary" : "btn-success"}" onclick="alternarCompletado('${tituloEscapado}', ${indice})">
            <i class="bi ${estaCompletado ? "bi-arrow-counterclockwise" : "bi-check-circle"}"></i>
            ${estaCompletado ? "Marcar como pendiente" : "Marcar como completado"}
        </button>
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
    `;

    const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById("modalCurso"));
    modal.show();
}

// Alterna el estado de completado de un curso en localStorage
function alternarCompletado(tituloCurso, indice) {
    let completados = JSON.parse(localStorage.getItem("cursosCompletados")) || [];
    if (completados.includes(tituloCurso)) {
        completados = completados.filter(item => item !== tituloCurso);
    } else {
        completados.push(tituloCurso);
    }
    localStorage.setItem("cursosCompletados", JSON.stringify(completados));
    renderizarTarjetasInicio();
    abrirDetalleCurso(indice);
}

// Guarda un nuevo curso con imagen predefinida o subida
function agregarArticulo() {
    const titulo = document.getElementById("artTitulo").value.trim();
    const contenido = document.getElementById("artContenido").value.trim();
    const imagenPredefinida = document.getElementById("artImagen").value;
    const inputArchivo = document.getElementById("artImagenArchivo");
    const archivo = inputArchivo && inputArchivo.files ? inputArchivo.files[0] : null;

    if (!titulo || !contenido) {
        alert("Completa el título y el contenido.");
        return;
    }

    const guardarConImagen = (imagenFinal) => {
        const articulos = JSON.parse(localStorage.getItem("articulos")) || [];
        const estilo = obtenerEstiloCurso({ titulo, imagen: imagenFinal });
        articulos.push({ titulo, contenido, imagen: imagenFinal, nivel: estilo.etiqueta });
        try {
            localStorage.setItem("articulos", JSON.stringify(articulos));
        } catch (e) {
            alert("La imagen es muy pesada para localStorage. Prueba con una más ligera o usa una predefinida.");
            return;
        }

        document.getElementById("artTitulo").value = "";
        document.getElementById("artContenido").value = "";
        if (inputArchivo) inputArchivo.value = "";
        listarArticulos();
    };

    if (archivo) {
        const lector = new FileReader();
        lector.onload = () => guardarConImagen(lector.result);
        lector.readAsDataURL(archivo);
    } else {
        guardarConImagen(imagenPredefinida);
    }
}

// Lista los cursos registrados en localStorage
function listarArticulos() {
    const articulos = JSON.parse(localStorage.getItem("articulos")) || [];
    if (articulos.length === 0) {
        document.getElementById("listaArticulos").innerHTML = "<p>No hay artículos registrados aún.</p>";
        return;
    }

    const html = articulos.map((a, i) => {
        const estilo = obtenerEstiloCurso(a);
        const rutaImagen = a.imagen || "imagenes/curso-general.png";

        return `
            <div class="card mb-2" style="max-width: 950px;">
                <div class="card-body d-flex justify-content-between align-items-center gap-3">
                    <div class="d-flex align-items-center gap-3">
                        <img src="${rutaImagen}" alt="${a.titulo}" class="rounded" style="width: 64px; height: 48px; object-fit: cover;" onerror="this.style.display='none'">
                        <div>
                            <h6 class="mb-1"><i class="bi ${estilo.icono} ${estilo.color} me-1"></i>${a.titulo} <span class="badge bg-light text-dark border ms-1">${estilo.etiqueta}</span></h6>
                            <p class="mb-0 text-secondary small">${a.contenido}</p>
                        </div>
                    </div>
                    <button class="btn btn-danger btn-sm" onclick="eliminarArticulo(${i})">Eliminar</button>
                </div>
            </div>
        `;
    }).join("");

    document.getElementById("listaArticulos").innerHTML = html;
}

// Elimina un curso de localStorage
function eliminarArticulo(indice) {
    const articulos = JSON.parse(localStorage.getItem("articulos")) || [];
    const eliminado = articulos[indice];
    articulos.splice(indice, 1);
    localStorage.setItem("articulos", JSON.stringify(articulos));

    if (eliminado && typeof obtenerSuscripciones === "function" && typeof guardarSuscripciones === "function") {
        guardarSuscripciones(obtenerSuscripciones().filter(s => s.tituloCurso !== eliminado.titulo));
    }

    listarArticulos();
}
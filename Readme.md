# AcademyWeb

## Presentación del Proyecto
**AcademyWeb** es una aplicación web desarrollada para las Unidades Tecnológicas de Santander (UTS), dentro de la asignatura **Programación Web** (Proyecto Corte 3). La plataforma permite gestionar y visualizar cursos interactivos, suscribirse o desuscribirse a cursos, consultar el listado de suscripciones desde el perfil administrador, administrar usuarios según su rol (`admin` y usuario global/`user`), consultar una API REST pública y actualizar credenciales de acceso.

## Integrantes
- **Integrante 1:** Edison Steve Diaz Gallo — 1095306302 estevediaz@uts.edu.co
- **Integrante 2:** [Nombre y Apellido del compañero] — [Código / Correo institucional]
- **Docente:** Carlos Adolfo Beltrán Castro
- **Programa:** Tecnología en Desarrollo de Sistemas Informáticos — UTS

## Temática
Plataforma educativa web interactiva de catálogo de cursos, suscripciones y gestión básica de usuarios con control de acceso por roles y consumo de servicios REST.

## Objetivos del Proyecto

### Objetivo General
Desarrollar una aplicación web modular, funcional y visualmente organizada que integre control de acceso por roles, gestión de cursos/artículos, suscripción y desuscripción a cursos, cambio de contraseña y consumo de API REST conforme a los lineamientos del Proyecto Corte 3.

### Objetivos Específicos
- Implementar un sistema de acceso con validación de credenciales y diferenciación de roles (`admin` y usuario global).
- Construir un catálogo inicial de cursos presentado en tarjetas interactivas con ventana modal, estado de completado y opción de suscribirse o desuscribirse.
- Permitir la creación y eliminación de cursos con soporte para imágenes predefinidas o cargadas por el usuario, limpiando suscripciones asociadas si se elimina el curso.
- Proveer al administrador una vista dedicada (`Suscripciones`) para consultar qué usuarios están suscritos a cada curso y la fecha de suscripción.
- Realizar operaciones CRUD de usuarios mediante `fetch` y sincronización de datos en el navegador.
- Documentar el funcionamiento de la arquitectura modular y de la API REST consumida.

## Justificación
Organizar el código en archivos separados por responsabilidad (`sesion.js`, `ui.js`, `cursos.js`, `usuarios.js`, `api.js` y `app.js`) facilita el mantenimiento, la lectura y la depuración del proyecto frente a mantener toda la lógica en un único archivo extenso. Asimismo, combinar una interfaz clara con un catálogo interactivo, gestión de suscripciones y consumo de API REST permite aplicar de forma práctica los conceptos vistos en clase.

## Requerimientos Funcionales
- **RF01 — Registro y Login:** Permitir el acceso mediante usuario/correo y clave, además del registro de nuevos usuarios en la estructura JSON de almacenamiento.
- **RF02 — Control de Roles:** Mostrar el menú completo (`Inicio`, `APIREST`, `Artículos`, `Suscripciones`, `Configuración`, `Contraseña` y `Salir`) al perfil `admin` y un menú restringido (`Inicio`, `Contraseña` y `Salir`) al usuario global.
- **RF03 — Plantilla de Presentación:** Mostrar el logo de **AcademyWeb**, la información del usuario activo y la fecha y hora actualizadas en tiempo real.
- **RF04 — Catálogo y Gestión de Cursos:** Precargar un conjunto inicial de cursos, mostrarlos en tarjetas interactivas en `Inicio` con modal y estado de completado, y permitir agregar o eliminar cursos con imagen en `Artículos`.
- **RF05 — Suscripción y Desuscripción a Cursos:** Permitir que el usuario en sesión se suscriba o desuscriba a un curso desde su detalle modal, reflejando su estado (`Suscrito` / `No suscrito`) y permitiendo al administrador consultar todas las suscripciones activas en la sección `Suscripciones`.
- **RF06 — CRUD de Usuarios:** Listar, crear, editar y eliminar usuarios utilizando peticiones con `fetch` y actualizando la persistencia local (incluyendo la limpieza de suscripciones si se elimina un usuario).
- **RF07 — Cambio de Contraseña:** Validar la contraseña actual del usuario en sesión y actualizarla por una nueva clave.
- **RF08 — Consumo de API REST:** Consultar datos desde una API REST pública (`JSONPlaceholder`) y mostrarlos en la sección `APIREST`.

## Requerimientos No Funcionales
- **RNF01 — Usabilidad y Diseño Responsivo:** Interfaz construida con HTML5, Bootstrap 5 y Bootstrap Icons adaptable a distintos tamaños de pantalla.
- **RNF02 — Mantenibilidad y Modularidad:** Separación del código JavaScript en módulos independientes según su función (`sesion.js`, `ui.js`, `cursos.js`, `usuarios.js`, `api.js` y `app.js`).
- **RNF03 — Persistencia y Rendimiento:** Almacenamiento en `localStorage` para usuarios, sesión, catálogo de cursos, cursos completados y suscripciones (`suscripciones`), con manejo de imágenes ligeras para evitar saturar el almacenamiento local.
- **RNF04 — Seguridad Básica de Interfaz:** Redirección al inicio de sesión cuando no existe una sesión activa y restricción visual de opciones administrativas para usuarios estándar.

## Funcionamiento de la API REST
La aplicación consume la API pública de prueba **JSONPlaceholder** (`https://jsonplaceholder.typicode.com/users`) mediante la función `fetch()` en `js/api.js`:
- **GET (`/users?_limit=3`):** Obtiene usuarios de ejemplo para mostrarlos en la sección `APIREST`.
- **GET / POST / PUT / DELETE:** Se emplean en las funciones de `js/api.js` llamadas desde `js/usuarios.js` para practicar el ciclo de peticiones HTTP en la gestión de usuarios, combinándolo con el guardado local en `localStorage`.

*(Nota: Si en tu entrega utilizan `json-server`, MongoDB o una base en la nube específica, indica aquí la URL o configuración correspondiente).*

## Estructura del Proyecto
```text
├── index.html
├── dashboard.html
├── README.md
├── imagenes/
└── js/
    ├── api.js
    ├── app.js
    ├── cursos.js
    ├── sesion.js
    ├── ui.js
    └── usuarios.js



    GitHub: https://github.com/edisonsteve45-cell/academy-web
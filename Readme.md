# AcademyWeb

## Presentación del Proyecto
**AcademyWeb** es una aplicación web desarrollada para las Unidades Tecnológicas de Santander (UTS), dentro de la asignatura **Programación Web** (Proyecto Corte 3). La plataforma permite gestionar y visualizar cursos interactivos, administrar usuarios según su rol (`admin` y usuario global/`user`), consultar una API REST pública y actualizar credenciales de acceso.

## Integrantes
* **Integrante 1:** q — 1095306302 estevediaz@uts.edu.co
* **Integrante 2:** [Nombre y Apellido del compañero] — [Código / Correo institucional]
* **Docente:** Carlos Adolfo Beltrán Castro
* **Programa:** Tecnología en Desarrollo de Sistemas Informáticos — UTS

## Temática
Plataforma educativa web interactiva de catálogo de cursos y gestión básica de usuarios con control de acceso por roles y consumo de servicios REST.

## Objetivos del Proyecto

### Objetivo General
Desarrollar una aplicación web modular, funcional y visualmente organizada que integre control de acceso por roles, gestión de cursos/artículos, cambio de contraseña y consumo de API REST conforme a los lineamientos del Proyecto Corte 3.

### Objetivos Específicos
* Implementar un sistema de acceso con validación de credenciales y diferenciación de roles (`admin` y usuario global).
* Construir un catálogo inicial de cursos presentado en tarjetas interactivas con ventana modal y seguimiento de estado.
* Permitir la creación y eliminación de cursos con soporte para imágenes predefinidas o cargadas por el usuario.
* Realizar operaciones CRUD de usuarios mediante `fetch` y sincronización de datos en el navegador.
* Documentar el funcionamiento de la arquitectura modular y de la API REST consumida.

## Justificación
Organizar el código en archivos separados por responsabilidad (`sesion.js`, `ui.js`, `cursos.js`, `usuarios.js` y `api.js`) facilita el mantenimiento, la lectura y la depuración del proyecto frente a mantener toda la lógica en un único archivo extenso. Asimismo, combinar una interfaz clara con un catálogo interactivo y consumo de API REST permite aplicar de forma práctica los conceptos vistos en clase.

## Requerimientos Funcionales
* **RF01 — Registro y Login:** Permitir el acceso mediante usuario/correo y clave, además del registro de nuevos usuarios en la estructura JSON de almacenamiento.
* **RF02 — Control de Roles:** Mostrar el menú completo (`Inicio`, `APIREST`, `Artículos`, `Configuración`, `Contraseña` y `Salir`) al perfil `admin` y un menú restringido (`Inicio`, `Contraseña` y `Salir`) al usuario global.
* **RF03 — Plantilla de Presentación:** Mostrar el logo de **AcademyWeb**, la información del usuario activo y la fecha y hora actualizadas en tiempo real.
* **RF04 — Catálogo y Gestión de Cursos:** Precargar un conjunto inicial de cursos, mostrarlos en tarjetas interactivas en `Inicio` con modal y estado de completado, y permitir agregar o eliminar cursos con imagen en `Artículos`.
* **RF05 — CRUD de Usuarios:** Listar, crear, editar y eliminar usuarios utilizando peticiones con `fetch` y actualizando la persistencia local.
* **RF06 — Cambio de Contraseña:** Validar la contraseña actual del usuario en sesión y actualizarla por una nueva clave.
* **RF07 — Consumo de API REST:** Consultar datos desde una API REST pública (`JSONPlaceholder`) y mostrarlos en la sección `APIREST`.

## Requerimientos No Funcionales
* **RNF01 — Usabilidad y Diseño Responsivo:** Interfaz construida con HTML5, Bootstrap 5 y Bootstrap Icons adaptable a distintos tamaños de pantalla.
* **RNF02 — Mantenibilidad y Modularidad:** Separación del código JavaScript en módulos independientes según su función (`sesion.js`, `ui.js`, `cursos.js`, `usuarios.js`, `api.js`).
* **RNF03 — Persistencia y Rendimiento:** Respuesta ágil en el navegador y manejo de imágenes ligeras para evitar saturar el almacenamiento local.
* **RNF04 — Seguridad Básica de Interfaz:** Redirección al inicio de sesión cuando no existe una sesión activa y restricción visual de opciones administrativas para usuarios estándar.

## Funcionamiento de la API REST
La aplicación consume la API pública de prueba **JSONPlaceholder** (`https://jsonplaceholder.typicode.com/users`) mediante la función `fetch()` en `js/api.js`:
* **GET (`/users?_limit=3`):** Obtiene usuarios de ejemplo para mostrarlos en la sección `APIREST`.
* **GET / POST / PUT / DELETE:** Se emplean en las funciones de `js/api.js` llamadas desde `js/usuarios.js` para practicar el ciclo de peticiones HTTP en la gestión de usuarios, combinándolo con el guardado local en `localStorage`.

*(Nota: Si en tu entrega utilizan `json-server`, MongoDB o una base en la nube específica, indica aquí la URL o configuración correspondiente).*

## Estructura del Proyecto
```text
├── index.html
├── dashboard.html
├── README.md
├── imagenes/
└── js/
    ├── api.js
    ├── cursos.js
    ├── sesion.js
    ├── ui.js
    └── usuarios.js
    └── app.js
```

## Repositorio y Sustentación
* **Repositorio en GitHub:** `[Enlace a tu repositorio de GitHub]`
* **Sustentación:** `[Enlace al video de sustentación o fecha de presentación en clase]`
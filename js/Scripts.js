// Selección de elementos del DOM
const navegacionPrincipal = document.querySelector("#navegacion-principal");
const botonAbrirMenu = document.querySelector("#abrir-menu");
const botonCerrarMenu = document.querySelector("#cerrar-menu");
const fondoOscuro = document.querySelector("#fondo-oscuro");
const contenedorMedia = document.querySelector("#contenedor-media");

// Objeto con los recursos multimedia y sus descripciones personalizadas
const recursosMedia = {
    video: {
        tipo: "video",
        descripcion: "Dan a conocer la experiencia que se vivió el 14 de febrero con las diferentes actividades del plantel y algunas anécdotas románticas interesantes",
        html: `
            <video class="video-podcast" controls>
                <source src="videos/video.mp4" type="video/mp4">
            </video>
        `,
    },
    audio1: {
        tipo: "audio",
        descripcion: "En este podcast los jóvenes nos platican acerca de los mundiales que han habido en diferentes años y países además de la emocionante dinámica que hay al esperar cada uno",
        html: `
            <audio controls style="width: 100%; display: block;">
                <source src="audios/audio1.mpeg" type="audio/mpeg">
            </audio>
        `,
    },
    audio2: {
        tipo: "audio",
        descripcion: "Aquí nos cuentan de cómo se lleva a cabo el procedimiento de presentar un examen extraordinario en nuestro plantel y prepararse muy bien antes de presentarlo",
        html: `
            <audio controls style="width: 100%; display: block;">
                <source src="audios/audio2.mpeg" type="audio/mpeg">
            </audio>
        `,
    },
};

// Función para mostrar el menú
function abrirMenu() {
    navegacionPrincipal.classList.add("visible");
    fondoOscuro.classList.add("visible");
}

// Función para ocultar el menú
function cerrarMenu() {
    navegacionPrincipal.classList.remove("visible");
    fondoOscuro.classList.remove("visible");
}

// Cambia el contenido multimedia (video/audio) mostrándolo dentro de una tarjeta con su descripción
function cambiarMedia(tipo) {
    const recurso = recursosMedia[tipo];
    if (!recurso || !contenedorMedia) return;

    // Crear la tarjeta contenedora
    const tarjeta = document.createElement("div");
    tarjeta.className = "tarjeta-media-contenido";
    tarjeta.innerHTML = `
        <div class="reproductor-media">
            ${recurso.html}
        </div>
        <p class="descripcion-media">${recurso.descripcion}</p>
    `;

    // Limpiar y agregar nueva tarjeta
    contenedorMedia.innerHTML = "";
    contenedorMedia.appendChild(tarjeta);
}

// Eventos de botones
botonAbrirMenu?.addEventListener("click", abrirMenu);
botonCerrarMenu?.addEventListener("click", cerrarMenu);
fondoOscuro?.addEventListener("click", cerrarMenu);

// Cierra menú con tecla ESC
document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
        cerrarMenu();
    }
});

// Eventos para cambiar contenido al hacer clic en estrellas
document.querySelectorAll(".enlace-estrella").forEach((enlace) => {
    enlace.addEventListener("click", (evento) => {
        evento.preventDefault();
        cambiarMedia(enlace.dataset.media);
    });
});
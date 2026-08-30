// ==========================================
// FF ZONE 0.00.01
// SISTEMA PRINCIPAL
// ==========================================


// Botón "EXPLORAR FF ZONE"
function explorar() {

    const secciones = document.getElementById("secciones");

    secciones.scrollIntoView({
        behavior: "smooth"
    });

}


// Abrir una sección
function abrirSeccion(seccion) {

    const contenido = document.getElementById("contenido");

    const contenidoDinamico =
        document.getElementById("contenido-dinamico");


    let titulo = "";
    let texto = "";


    // ==========================================
    // PERSONAJES
    // ==========================================

    if (seccion === "personajes") {

    titulo = "👤 PERSONAJES";

    texto = `
        <div class="personaje-prueba">

            <h3>Personajes de Free Fire</h3>

            <p>
                Aquí estarán todos los personajes disponibles
                y podrás consultar su información.
            </p>

            <div class="personaje-card">

                <h3>PERSONAJE DE PRUEBA</h3>

                <p>
                    🔥 Esta es una ficha de prueba.
                </p>

                <p>
                    <strong>Habilidad:</strong>
                    Próximamente.
                </p>

                <p>
                    <strong>Tipo:</strong>
                    Activa / Pasiva.
                </p>

                <p>
                    <strong>Historia:</strong>
                    Próximamente agregaremos la historia
                    del personaje.
                </p>

                <p>
                    <strong>¿Cómo utilizarlo?</strong>
                    Aquí colocaremos recomendaciones
                    para aprovechar su habilidad.
                </p>

            </div>

        </div>
    `;
}


    // ==========================================
    // MASCOTAS
    // ==========================================

    else if (seccion === "mascotas") {

        titulo = "🐾 MASCOTAS";

        texto = `
            <p>
                Descubre las mascotas de Free Fire
                y conoce sus habilidades.
            </p>

            <br>

            <p>
                Próximamente añadiremos la información
                completa de cada mascota.
            </p>
        `;
    }


    // ==========================================
    // ARMAS
    // ==========================================

    else if (seccion === "armas") {

        titulo = "🔫 ARMAS";

        texto = `
            <p>
                En esta sección encontrarás los diferentes
                tipos de armas de Free Fire.
            </p>

            <br>

            <p>
                Próximamente añadiremos las categorías
                y características de las armas.
            </p>
        `;
    }


    // ==========================================
    // OBJETOS
    // ==========================================

    else if (seccion === "objetos") {

        titulo = "🎒 OBJETOS Y EQUIPAMIENTO";

        texto = `
            <p>
                Aquí encontrarás información sobre los
                objetos utilizados durante las partidas.
            </p>

            <br>

            <p>
                Munición, chalecos, cascos, hongos,
                botiquines, silenciadores y más.
            </p>
        `;
    }


    // ==========================================
    // MAPAS
    // ==========================================

    else if (seccion === "mapas") {

        titulo = "🗺️ MAPAS";

        texto = `
            <p>
                Explora los mapas de Free Fire.
            </p>

            <br>

            <p>
                Próximamente añadiremos información
                sobre cada mapa y sus lugares importantes.
            </p>
        `;
    }


    // ==========================================
    // HISTORIA
    // ==========================================

    else if (seccion === "historia") {

        titulo = "📖 HISTORIA DE FREE FIRE";

        texto = `
            <p>
                Conoce el origen y la evolución de Free Fire.
            </p>

            <br>

            <p>
                Crearemos una línea temporal desde sus
                primeros años hasta la actualidad.
            </p>
        `;
    }


    // ==========================================
    // REDES SOCIALES
    // ==========================================

    else if (seccion === "redes") {

        titulo = "🌐 MIS REDES SOCIALES";

        texto = `
            <p>
                Aquí encontrarás mis redes sociales
                y contenido relacionado con FF ZONE.
            </p>

            <br>

            <p>
                Próximamente agregaremos los enlaces.
            </p>
        `;
    }


    // ==========================================
    // MENSAJE
    // ==========================================

    else if (seccion === "mensaje") {

        titulo = "💬 UN MENSAJE PARA LOS JUGADORES";

        texto = `
            <p>
                <strong>
                    No existen mancos,
                    solo jugadores sin experiencia.
                </strong>
            </p>

            <br>

            <p>
                Todos empezamos desde cero.
                Practica, aprende y disfruta el juego.
            </p>
        `;
    }


    // ==========================================
    // MOSTRAR INFORMACIÓN
    // ==========================================

    contenidoDinamico.innerHTML = `
        <h2>${titulo}</h2>
        ${texto}
    `;


    contenido.classList.add("activo");


    contenido.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// ==========================================
// CERRAR SECCIÓN
// ==========================================

function cerrarSeccion() {

    const contenido =
        document.getElementById("contenido");

    contenido.classList.remove("activo");

}

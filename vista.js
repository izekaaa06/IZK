
/* ========================================
   CONFIGURACIÓN DE DISCOS
======================================== */

const discos = {

    1: {
        fondo: "fondos de pagina 3/fondo-1.png",
        cancion: "canciones/disc-c1.mp3",
        imagen: "imagenes/disc-1.png"
    },

    2: {
        fondo: "fondos de pagina 3/fondo-2.png",
        cancion: "canciones/disc-c2.mp3",
        imagen: "imagenes/disc-2.png"
    },

    3: {
        fondo: "fondos de pagina 3/fondo-3.png",
        cancion: "canciones/disc-c3.mp3",
        imagen: "imagenes/disc-3.png"
    },

    4: {
        fondo: "fondos de pagina 3/fondo-4.png",
        cancion: "canciones/disc-c4.mp3",
        imagen: "imagenes/disc-4.png"
    },
    
    5: {
        fondo: "fondos de pagina 3/fondo-5.png",
        cancion: "canciones/disc-c5.mp3",
        imagen: "imagenes/disc-5.png"
    },

    6: {
        fondo: "fondos de pagina 3/fondo-6.png",
        cancion: "canciones/disc-c6.mp3",
        imagen: "imagenes/disc-6.png"
    },

    7: {
        fondo: "fondos de pagina 3/fondo-7.png",
        cancion: "canciones/disc-c7.mp3",
        imagen: "imagenes/disc-7.png"
    },

    8: {
        fondo: "fondos de pagina 3/fondo-8.png",
        cancion: "canciones/disc-c8.mp3",
        imagen: "imagenes/disc-8.png"
    },

    9: {
        fondo: "fondos de pagina 3/fondo-9.png",
        cancion: "canciones/disc-c9.mp3",
        imagen: "imagenes/disc-9.png"
    },

    10: {
        fondo: "fondos de pagina 3/fondo-10.png",
        cancion: "canciones/disc-c10.mp3",
        imagen: "imagenes/disc-10.png"
    },

    11: {
        fondo: "fondos de pagina 3/fondo-11.png",
        cancion: "canciones/disc-c11.mp3",
        imagen: "imagenes/disc-11.png"
    },

    12: {
        fondo: "fondos de pagina 3/fondo-12.png",
        cancion: "canciones/disc-c12.mp3",
        imagen: "imagenes/disc-12.png"
    },

    13: {
        fondo: "fondos de pagina 3/fondo-13.png",
        cancion: "canciones/disc-c13.mp3",
        imagen: "imagenes/disc-13.png"
    },

    14: {
        fondo: "fondos de pagina 3/fondo-14.png",
        cancion: "canciones/disc-c14.mp3",
        imagen: "imagenes/disc-14.png"
    },

    15: {
        fondo: "fondos de pagina 3/fondo-15.png",
        cancion: "canciones/disc-c15.mp3",
        imagen: "imagenes/disc-15.png"
    }

    
};


/* ========================================
   IDENTIFICAR DISCO
======================================== */

const parametros = new URLSearchParams(window.location.search);
const numeroDisco = parametros.get("disco");
const disco = discos[numeroDisco];


/* ========================================
   ELEMENTOS
======================================== */

const fondo = document.getElementById("recordBackground");
const imagenDisco = document.getElementById("recordDisc");
const audio = document.getElementById("recordAudio");

const playerWindow = document.querySelector(".cd-player-window");

const playPauseButton = document.getElementById("playPauseButton");
const stopButton = document.getElementById("stopButton");
const previousButton = document.getElementById("previousButton");
const nextButton = document.getElementById("nextButton");

const seekBar = document.getElementById("seekBar");

const totalTime = document.getElementById("totalTime");
const currentTime = document.getElementById("currentTime");

const volumeBar = document.getElementById("volumeBar");
const volumeUp = document.getElementById("volumeUp");
const volumeDown = document.getElementById("volumeDown");


/* ========================================
   FORMATO DE TIEMPO
======================================== */

function formatTime(seconds) {

    if (!Number.isFinite(seconds)) {
        return "00:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return (
        String(minutes).padStart(2, "0") +
        ":" +
        String(remainingSeconds).padStart(2, "0")
    );

}


/* ========================================
   CARGAR DISCO
======================================== */

if (disco) {

    fondo.src = disco.fondo;
    imagenDisco.src = disco.imagen;
    audio.src = disco.cancion;

    document.querySelector(".vista-screen").style.setProperty(
        "--vista-fondo",
        `url("${disco.fondo}")`
    );
    fondo.onerror = () => {
        console.error("No se pudo encontrar la imagen de fondo:", disco.fondo);
    };

    imagenDisco.onerror = () => {
        console.error("No se pudo encontrar el PNG del disco:", disco.imagen);
    };

    audio.load();

} else {

    playerWindow.innerHTML = "<p>DISCO NO ENCONTRADO</p>";

    imagenDisco.style.display = "none";

}


/* ========================================
   REPRODUCIR Y PAUSAR
======================================== */

if (disco) {

    playPauseButton.addEventListener("click", () => {

        if (audio.paused) {

            audio.play().catch(error => {
                console.error("No se pudo reproducir el audio:", error);
            });

        } else {

            audio.pause();

        }

    });


    /* CAMBIO DE ESTADO DEL DISCO */

    audio.addEventListener("play", () => {

        playPauseButton.textContent = "Ⅱ";
        imagenDisco.classList.add("is-playing");

    });


    audio.addEventListener("pause", () => {

        playPauseButton.textContent = "▶";
        imagenDisco.classList.remove("is-playing");

    });


    audio.addEventListener("ended", () => {

        imagenDisco.classList.remove("is-playing");
        playPauseButton.textContent = "▶";

    });


    /* ========================================
       DETENER
    ======================================== */

    stopButton.addEventListener("click", () => {

        audio.pause();
        audio.currentTime = 0;

    });


    /* ========================================
       TIEMPO TOTAL
    ======================================== */

    audio.addEventListener("loadedmetadata", () => {

        totalTime.textContent = formatTime(audio.duration);

    });


    /* ========================================
       TIEMPO ACTUAL
    ======================================== */

    audio.addEventListener("timeupdate", () => {

        currentTime.textContent = formatTime(audio.currentTime);

        if (Number.isFinite(audio.duration) && audio.duration > 0) {

            seekBar.value =
                (audio.currentTime / audio.duration) * 100;

        }

    });


    /* ========================================
       BARRA DE PROGRESO
    ======================================== */

    seekBar.addEventListener("input", () => {

        if (Number.isFinite(audio.duration) && audio.duration > 0) {

            audio.currentTime =
                (seekBar.value / 100) * audio.duration;

        }

    });


    /* ========================================
       VOLUMEN
    ======================================== */

    audio.volume = 0.7;

    volumeBar.addEventListener("input", () => {

        audio.volume = Number(volumeBar.value);

    });


    volumeUp.addEventListener("click", () => {

        audio.volume = Math.min(1, audio.volume + 0.1);
        volumeBar.value = audio.volume;

    });


    volumeDown.addEventListener("click", () => {

        audio.volume = Math.max(0, audio.volume - 0.1);
        volumeBar.value = audio.volume;

    });


    /* ========================================
       BOTONES DE PISTA
    ======================================== */

    previousButton.addEventListener("click", () => {

        audio.currentTime = 0;

    });


    nextButton.addEventListener("click", () => {

        if (Number.isFinite(audio.duration)) {
            audio.currentTime = audio.duration;
        }

    });

}

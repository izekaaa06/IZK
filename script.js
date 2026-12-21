
/* =========================
   ELEMENTOS
========================= */

const records = document.querySelectorAll(".record-card");

const previousButton = document.getElementById("previousButton");
const nextButton = document.getElementById("nextButton");

const counter = document.getElementById("recordCounter");

/* =========================
   CONFIGURACIÓN
========================= */

let activeIndex = 0;

const totalRecords = records.length;

/* =========================
   CALCULAR POSICIONES
========================= */

function getPosition(index) {

    const difference =
        (index - activeIndex + totalRecords) % totalRecords;

    if (difference === 0) return "center";

    if (difference === 1) return "right";

    if (difference === totalRecords - 1) return "left";

    return "hidden";
}

/* =========================
   ACTUALIZAR CARRUSEL
========================= */

function updateRecords() {

    records.forEach((record, index) => {

        const position = getPosition(index);

        record.dataset.position = position;

        record.classList.toggle(
            "active",
            position === "center"
        );

    });

    if (counter) {

        counter.textContent =
            `${String(activeIndex + 1).padStart(2, "0")} / ${String(totalRecords).padStart(2, "0")}`;

    }

}

/* =========================
   SIGUIENTE DISCO
========================= */

function goNext() {

    activeIndex = (activeIndex + 1) % totalRecords;

    updateRecords();

}

/* =========================
   DISCO ANTERIOR
========================= */

function goPrevious() {

    activeIndex =
        (activeIndex - 1 + totalRecords) % totalRecords;

    updateRecords();

}

/* =========================
   EVENTOS DE BOTONES
========================= */

if (nextButton) {
    nextButton.addEventListener("click", goNext);
}

if (previousButton) {
    previousButton.addEventListener("click", goPrevious);
}

/* =========================
   SELECCIONAR DISCO
========================= */

records.forEach((record, index) => {

    record.addEventListener("click", () => {

        const discoSeleccionado = record.dataset.disco;

        // Si el disco no está en el centro, lo centramos.
        if (index !== activeIndex) {

            activeIndex = index;

            updateRecords();

            return;

        }

        // Si está en el centro, entramos a su experiencia.
        window.location.href = `vista.html?disco=${discoSeleccionado}`;

    });

});
/* =========================
   INICIAR
========================= */

if (totalRecords > 0) {
    updateRecords();
}

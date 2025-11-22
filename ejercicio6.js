const formulario = document.getElementById("formulario");
const inputNombre = document.getElementById("nombre");
const inputCorreo = document.getElementById("correo");

const errorNombre = document.getElementById("error-nombre");
const errorCorreo = document.getElementById("error-correo");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    let valido = true;

    if (inputNombre.value.trim() === "") {
        errorNombre.textContent = "";
        const span = document.createElement("span");
        span.textContent = "El nombre es obligatorio";
        span.style.color = "red";
        errorNombre.appendChild(span);
        valido = false;
    }

    if (inputCorreo.value.trim() === "") {
        errorCorreo.textContent = ""; 
        const span = document.createElement("span");
        span.textContent = "El correo es obligatorio";
        span.style.color = "red";
        errorCorreo.appendChild(span);
        valido = false;
    }

    if (valido) {
        alert("Formulario enviado correctamente");
        formulario.reset();
        errorNombre.textContent = "";
        errorCorreo.textContent = "";
    }
});

inputNombre.addEventListener("input", () => {
    errorNombre.textContent = "";
});

inputCorreo.addEventListener("input", () => {
    errorCorreo.textContent = "";
});

const botonDiseno = document.getElementById("cambiar-diseno");
const body = document.body;

botonDiseno.addEventListener("click", function() {
    body.classList.toggle("oscuro");
});

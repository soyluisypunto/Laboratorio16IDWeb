const miniaturas = document.querySelectorAll(".miniatura1");
const imagenPrincipal = document.getElementById("img-grande");

miniaturas.forEach(mini => {
    mini.addEventListener("click", () => {
        imagenPrincipal.src = mini.src;
    });
});
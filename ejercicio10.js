const cuadrado = document.getElementById("cuadrado");
const botonMover = document.getElementById("Mover");
const botonReiniciar = document.getElementById("Reiniciar");

botonMover.addEventListener("click", () => {
    cuadrado.classList.add("mover");
});

botonReiniciar.addEventListener("click", () => {
    cuadrado.classList.remove("mover");
});

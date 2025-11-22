const inputNombre18 = document.getElementById("nombreJson");
const btnGuardar = document.getElementById("guardarJson");

btnGuardar.addEventListener("click", () => {
    const nombre = inputNombre18.value.trim();

    if (nombre === "") {
        alert("Escribe un nombre");
        return;
    }

    const obj = { nombre: nombre };
    const json = JSON.stringify(obj);

    console.log("JSON generado:", json);
});

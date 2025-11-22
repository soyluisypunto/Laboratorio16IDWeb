const form = document.querySelector("#form");
const nombreInput = document.querySelector("#crud-nombre");
const edadInput = document.querySelector("#crud-edad");
const tbody11 = document.querySelector("#tbody11");

let usuarios = [];
let editIndex = null;

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = nombreInput.value.trim();
    const edad = edadInput.value.trim();

    if (nombre === "" || edad === "") {
        alert("Completa todos los campos");
        return;
    }

    if (editIndex === null) {
        usuarios.push({ nombre, edad });
    } else {
        usuarios[editIndex] = { nombre, edad };
        editIndex = null;
    }

    form.reset();
    renderTabla();
});

function renderTabla() {
    tbody11.innerHTML = "";

    usuarios.forEach((user, index) => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${user.nombre}</td>
            <td>${user.edad}</td>
            <td>
                <button data-accion="editar" data-id="${index}">Editar</button>
                <button data-accion="eliminar" data-id="${index}">Eliminar</button>
            </td>
        `;

        tbody11.appendChild(tr);
    });
}

tbody11.addEventListener("click", (e) => {
    if (e.target.tagName !== "BUTTON") return;

    const accion = e.target.dataset.accion;
    const id = e.target.dataset.id;

    if (accion === "eliminar") {
        usuarios.splice(id, 1);
        renderTabla();
        return;
    }

    if (accion === "editar") {
        const user = usuarios[id];
        nombreInput.value = user.nombre;
        edadInput.value = user.edad;
        editIndex = id;
    }
});

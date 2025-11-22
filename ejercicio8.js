const productos = [
    { nombre: "Laptop", precio: 3500 },
    { nombre: "Mouse", precio: 80 },
    { nombre: "Teclado", precio: 150 },
    { nombre: "Monitor", precio: 700 }
];

const contenedor = document.getElementById("contenedor-tabla");
const botonGenerar = document.getElementById("generar");

function formatearMoneda(valor) {
    return "S/ " + valor.toFixed(2);
}

function generarTabla(array) {
    contenedor.innerHTML = "";

    if (!Array.isArray(array) || array.length === 0) {
        const msg = document.createElement("p");
        msg.textContent = "No hay productos para mostrar.";
        contenedor.appendChild(msg);
        return;
    }

    const table = document.createElement("table");
    const thead = document.createElement("thead");
    const trHead = document.createElement("tr");

    const keys = Object.keys(array[0]);
    keys.forEach(key => {
        const th = document.createElement("th");
        th.textContent = key.charAt(0).toUpperCase() + key.slice(1);
        trHead.appendChild(th);
    });
    thead.appendChild(trHead);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");

    array.forEach(obj => {
        const tr = document.createElement("tr");
        keys.forEach(key => {
            const td = document.createElement("td");
            let valor = obj[key];

            if (typeof valor === "number" && key.toLowerCase().includes("precio")) {
                td.textContent = formatearMoneda(valor);
            } else {
                td.textContent = valor;
            }

            tr.appendChild(td);
        });
        tbody.appendChild(tr);
    });

    table.appendChild(tbody);
    contenedor.appendChild(table);
}

botonGenerar.addEventListener("click", () => generarTabla(productos));

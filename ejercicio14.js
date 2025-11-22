const productos14 = [
    { nombre: "Laptop", precio: 3500 },
    { nombre: "Mouse", precio: 50 },
    { nombre: "Teclado", precio: 120 }
];

const json = JSON.stringify(productos14);

const productosConvertidos = JSON.parse(json);

const ul = document.getElementById("listaProductos");

productosConvertidos.forEach(p => {
    const li = document.createElement("li");
    li.textContent = p.nombre;
    ul.appendChild(li);
});

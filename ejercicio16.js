const jsonLibros = '[{"titulo":"Cien años de soledad","autor":"Gabriel García Márquez"},{"titulo":"Don Quijote de la Mancha","autor":"Miguel de Cervantes"},{"titulo":"La sombra del viento","autor":"Carlos Ruiz Zafón"},{"titulo":"1984","autor":"George Orwell"}]';

const libros = JSON.parse(jsonLibros);
const cont = document.getElementById("tablaLibros");
const table16 = document.createElement("table");
const thead16 = document.createElement("thead");
const trHead16 = document.createElement("tr");

const th1 = document.createElement("th");
th1.textContent = "Título";

const th2 = document.createElement("th");
th2.textContent = "Autor";

trHead16.appendChild(th1);
trHead16.appendChild(th2);
thead16.appendChild(trHead16);
table16.appendChild(thead16);

const tbody16 = document.createElement("tbody");

libros.forEach(l => {
    const tr = document.createElement("tr");
    const td1 = document.createElement("td");
    const td2 = document.createElement("td");
    td1.textContent = l.titulo;
    td2.textContent = l.autor;
    tr.appendChild(td1);
    tr.appendChild(td2);
    tbody16.appendChild(tr);
});

table16.appendChild(tbody16);
cont.appendChild(table16);

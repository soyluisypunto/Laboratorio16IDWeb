const jsonTareas = `[
    { "titulo": "Estudiar JavaScript", "completada": true },
    { "titulo": "Hacer ejercicios", "completada": false },
    { "titulo": "Leer documentación", "completada": true }
]`;

const tareas = JSON.parse(jsonTareas);
const lista19 = document.getElementById("listaTareas");

tareas.forEach(t => {
    const li = document.createElement("li");
    li.textContent = t.titulo;
    
    if (t.completada) {
        li.style.color = "green";
        li.style.fontWeight = "bold";
    } else {
        li.style.color = "red";
    }

    lista19.appendChild(li);
});

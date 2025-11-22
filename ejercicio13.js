const cadenaJSON = '{"nombre":"Luis","edad":20,"ciudad":"Lima"}';

const persona13 = JSON.parse(cadenaJSON);

document.getElementById("resultado").textContent = persona13.nombre;

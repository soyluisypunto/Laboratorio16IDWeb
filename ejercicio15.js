const usuario15 = {
    nombre: "Luis",
    correo: "luis@example.com",
    rol: "Administrador"
};

localStorage.setItem("usuarioData", JSON.stringify(usuario15));

const recuperado = JSON.parse(localStorage.getItem("usuarioData"));

const div = document.getElementById("usuarioInfo");

div.innerHTML = `
    <p><strong>Nombre:</strong> ${recuperado.nombre}</p>
    <p><strong>Correo:</strong> ${recuperado.correo}</p>
    <p><strong>Rol:</strong> ${recuperado.rol}</p>
`;

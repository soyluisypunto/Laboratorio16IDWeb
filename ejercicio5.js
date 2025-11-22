const input = document.getElementById('texto');
const agregar = document.getElementById('Agregar');
const BorrarUltimo = document.getElementById('BorrarUltimo');
const lista = document.getElementById('lista');

function agregarItem() {
      const texto = input.value.trim();
      if (!texto) return;
      const li = document.createElement('li');
      li.textContent = texto;
      lista.appendChild(li);
      input.value = '';
      input.focus();
    }

agregar.addEventListener('click', agregarItem);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') agregarItem();
    });
BorrarUltimo.addEventListener('click', () => {
      const ultimo = lista.lastElementChild;
      if (ultimo) {
        lista.removeChild(ultimo);
      } else {
        alert('La lista ya está vacía.');
      }
    });
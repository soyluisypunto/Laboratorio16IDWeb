const botonsuma = document.getElementById("sumar");
const botonresta = document.getElementById("restar");
const texto = document.getElementById("mensaje");
const spanNumero = document.getElementById("Contador");

let contador = 0;
botonsuma.addEventListener("click", function(){
    contador++;
    spanNumero.textContent = contador;
    texto.textContent = "";
});

botonresta.addEventListener("click", function(){
    if(contador < 1){
        texto.textContent = "Error"; return;
    } else {
        contador--;
        spanNumero.textContent = contador;
        texto.textContent = "";
    }
});
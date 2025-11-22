const parrafo = document.getElementById("parrafo");
const boton = document.getElementById("boton");
let cambiar = false;

boton.addEventListener("click", function(){
    if(cambiar){
    parrafo.textContent= "Texto original";
    } else {
        parrafo.textContent= "Texto cambiado"
    }
    cambiar = !cambiar;
});

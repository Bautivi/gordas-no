function mostrarImagen() {
let peso = document.getElementById("peso").value;
let resultado = document.getElementById("resultado");
let musica = document.getElementById("musica");

//innerHTML es una función para cambiar el valor de algo en HTML
resultado.innerHTML = ""; //Limpia lo anterior

if (peso >= 100) {
    resultado.innerHTML = '<img src="gordas_no.jpg">';
    musica.play();
    } else if (peso >= 50 && peso < 80) {
        resultado.innerHTML = '<img src="bien.jpg">';
        } else if (peso >= 80 && peso < 100) {
            resultado.innerHTML = '<img src="mmm.jpg">';
            }
}
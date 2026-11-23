const boton = document.getElementById('boton-color');

const color = document.getElementById('color');

let colorArriba = '#2B807B';

let colorAbajo = '#2B807B';


function generarColorHexAleatorio() {

    let digitos = '0123456789ABCDEF';

    let colorHex = '#';


    for(let i = 0; i < 6; i++) {

        let indiceAleatorio = Math.floor(Math.random() * 16);

        colorHex += digitos[indiceAleatorio];
    }

    return colorHex;
}


boton.addEventListener('click', function() {

    // el color de abajo pasa arriba
    colorArriba = colorAbajo;

    // nuevo color abajo
    colorAbajo = generarColorHexAleatorio();

    // cambia el texto
    color.textContent = colorAbajo;

    // divide el fondo en 2 colores
    document.body.style.background =
    'linear-gradient(' +
    colorArriba + ' 50%, ' +
    colorAbajo + ' 50%)';

});
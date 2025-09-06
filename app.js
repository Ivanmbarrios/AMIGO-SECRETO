let amigos = [];


function agregarAmigo() {
 
    const capturar = document.getElementById('amigo');
    const nombre = capturar.value.trim().replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, '');
    

    if (nombre === '') {
        alert("Por favor, inserte un nombre.");
        return;
    }
    const nombreFormateado = nombre.charAt(0).toUpperCase() + nombre.slice(1).toLowerCase();

    if (amigos.includes(nombreFormateado)) {
        alert("Este amigo ya está en la lista");
        return;
    }

    amigos.push(nombreFormateado);
    console.log('Amigos:', amigos);
    mostrarAmigos();
    limpiarCaja();
    actualizarEstadoBotones();
}


function limpiarCaja(){
    document.getElementById('amigo').value = '';
    document.getElementById('amigo').focus();
}


function mostrarAmigos() {

    let lista = document.getElementById('listaAmigos');
    let listaMostrada = '';
    
    for (let i = 0; i < amigos.length; i++) {
   
        listaMostrada += `<li>${amigos[i]}</li>`;
    }
    
    lista.innerHTML = listaMostrada;
}

function sortearAmigo() {

    let lista = document.getElementById('listaAmigos'); lista.innerHTML = "";
  
    if (amigos.length === 0) {
        alert("No hay amigos en la lista. Agrega algunos amigos primero.");
        return;
    }
  
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    
    
    const amigoSorteado = amigos[indiceAleatorio];
    
    let amigoSecreto = document.getElementById('resultado');
    amigoSecreto.innerHTML = `<li>¡El amigo secreto sorteado es: <strong>${amigoSorteado}</strong>!</li>`;

    document.getElementById('reiniciar').removeAttribute('disabled');
}

function reiniciarJuego() {
    amigos = [];
    document.getElementById('listaAmigos').innerHTML = "";
    document.getElementById('resultado').innerHTML = "";
    document.getElementById('reiniciar').setAttribute('disabled', 'true');
    limpiarCaja();
    actualizarEstadoBotones();
}

function actualizarEstadoBotones() {
    const botonReiniciar = document.getElementById('reiniciar');

    if (amigos.length === 0) {
        botonReiniciar.setAttribute('disabled', 'true');
    }
}


document.getElementById('amigo').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        agregarAmigo();
    }
});
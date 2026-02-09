function actualizarContador() {
    // FECHA CORRECTA: 14 de Junio (mes 5) de 2025
    const fechaInicio = new Date(2025, 5, 14, 0, 0, 0); 
    const ahora = new Date();
    const diferencia = ahora - fechaInicio;

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferencia / 1000 / 60) % 60);
    const segundos = Math.floor((diferencia / 1000) % 60);

    // Si la fecha es futura (antes del 14 de junio), mostrará ceros o un mensaje
    if (diferencia < 0) {
        document.getElementById("countdown").innerHTML = "¡Faltan poco para nuestro comienzo!";
    } else {
        document.getElementById("countdown").innerHTML = 
            `${dias} días, ${horas}h ${minutos}m ${segundos}s`;
    }
}

setInterval(actualizarContador, 1000);
actualizarContador();
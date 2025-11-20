let contador = 0;

function actualizarContador() {
    document.getElementById('counter').textContent = contador;
    
    const counterElement = document.getElementById('counter');
    counterElement.style.transform = 'scale(1.2)';
    setTimeout(() => {
        counterElement.style.transform = 'scale(1)';
    }, 200);
}

function incrementar() {
    contador++;
    actualizarContador();
}

function decrementar() {
    contador--;
    actualizarContador();
}

function resetear() {
    contador = 0;
    actualizarContador();
}

document.addEventListener('DOMContentLoaded', () => {
    console.log('Aplicación de Sincronización con Replit cargada correctamente');
    actualizarContador();
});

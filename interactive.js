// Funciones interactivas para la página
document.addEventListener('DOMContentLoaded', function() {
    const loveMessage = document.getElementById('love-message');
    const catRunner = document.getElementById('cat-runner');
    
    // Función para mostrar el mensaje de amor
    function showLoveMessage() {
        loveMessage.classList.add('show');
        setTimeout(() => {
            loveMessage.classList.remove('show');
        }, 3000); // El mensaje se oculta después de 3 segundos
    }
    
    // Función para hacer correr al gato
    function runCat() {
        catRunner.classList.add('run');
        setTimeout(() => {
            catRunner.classList.remove('run');
        }, 3000); // La animación dura 3 segundos
    }
    
    // Event listener para las teclas
    document.addEventListener('keydown', function(event) {
        const key = event.key.toLowerCase();
        
        if (key === 'c') {
            showLoveMessage();
            createHearts(); // Agregar corazones flotantes
        } else if (key === 'b') {
            runCat();
        }
    });
});

// Funciones adicionales para efectos especiales
function createHearts() {
    for (let i = 0; i < 10; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '💖';
        heart.style.cssText = `
            position: fixed;
            font-size: 2rem;
            color: #ff1493;
            pointer-events: none;
            z-index: 10000;
            left: ${Math.random() * 100}vw;
            top: 100vh;
            animation: floatUp 4s ease-out forwards;
        `;
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 4000);
    }
}

// Agregar CSS para los corazones flotantes
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            opacity: 1;
            transform: translateY(0) rotate(0deg);
        }
        100% {
            opacity: 0;
            transform: translateY(-100vh) rotate(360deg);
        }
    }
`;
document.head.appendChild(style);
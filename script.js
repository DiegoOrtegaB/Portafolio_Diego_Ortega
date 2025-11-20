document.addEventListener('DOMContentLoaded', function() {
        
    const textImage = document.getElementById('text-image');
    const section1 = document.getElementById('section-1'); // Elemento a observar
    const images = [
        'img/Portafolio-Grafico-02.png', 
        'img/Portafolio-Grafico-03.png'
    ];
    
    let currentIndex = 0;
    let animationInterval = null; 

    // La función que cambia la imagen
    function changeImage() {
        textImage.classList.remove('fade-in');
        textImage.classList.add('fade-out'); 

        setTimeout(() => {
            currentIndex = (currentIndex + 1) % images.length;
            textImage.src = images[currentIndex];
            textImage.classList.remove('fade-out'); 
            textImage.classList.add('fade-in'); 
        }, 500);
    }

    // --- Funciones para controlar la animación ---
    function startAnimation() {
        // Solo inicia si no está corriendo ya
        if (!animationInterval) { 
            animationInterval = setInterval(changeImage, 2000);
        }
    }

    function stopAnimation() {
        clearInterval(animationInterval);
        animationInterval = null; // Resetea el ID
    }

    // --- Configuración del IntersectionObserver ---
    const observerOptions = {
        root: null, 
        threshold: 0.5 
    };

    function handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startAnimation();
            } else {
                stopAnimation();
            }
        });
    }

    const observer = new IntersectionObserver(handleIntersection, observerOptions);
    
    if (section1) {
        observer.observe(section1);
    }
    
    const hoverVideo = document.getElementById('hoverVideo');
    const behanceArea = document.getElementById('behance-area');

    behanceArea.addEventListener('mouseenter', () => {
        hoverVideo.currentTime = 0;
        hoverVideo.play();
    });

    behanceArea.addEventListener('mouseleave', () => {
        hoverVideo.pause();
    });

    behanceArea.addEventListener('click', () => {
        window.open("https://www.behance.net/benny25", "_blank");
    });

});
// Configuración
const config = {
    cloudCount: 3,
    pollenCount: 20
};

// Función para animar el girasol suavemente
function animateSunflower() {
    const sunflower = document.querySelector('.sunflower');
    if (!sunflower) return;

    let startTime = Date.now();
    
    function animate() {
        const elapsed = Date.now() - startTime;
        const swayAngle = Math.sin(elapsed * 0.001) * config.swayIntensity;
        const verticalMove = Math.sin(elapsed * 0.0015) * 1;
        
        sunflower.style.transform = `rotate(${swayAngle}deg) translateY(${verticalMove}px)`;
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

// Función para animar el centro con pulso suave
function animateCenter() {
    const center = document.querySelector('.center');
    if (!center) return;

    let startTime = Date.now();
    
    function animate() {
        const elapsed = Date.now() - startTime;
        const scale = 1 + Math.sin(elapsed * 0.002) * 0.03;
        
        center.style.transform = `translateX(-50%) scale(${scale})`;
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

// Función para animar la imagen del girasol
function animateSunflower() {
    const sunflowerImage = document.querySelector('.sunflower-image');
    if (!sunflowerImage) return;

    let startTime = Date.now();
    
    function animate() {
        const elapsed = Date.now() - startTime;
        const wave = Math.sin(elapsed * 0.002);
        const brightness = 1.05 + wave * 0.03;
        const contrast = 1.1 + wave * 0.02;
        
        sunflowerImage.style.filter = `contrast(${contrast}) brightness(${brightness})`;
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

// Función para crear nubes dinámicas
function createClouds() {
    const cloudsContainer = document.querySelector('.clouds');
    if (!cloudsContainer) return;

    // Crear nubes adicionales si no existen
    for (let i = 4; i <= 6; i++) {
        if (!document.querySelector(`.cloud${i}`)) {
            const cloud = document.createElement('div');
            cloud.className = `cloud cloud${i}`;
            
            // Configurar propiedades de la nube
            const size = 50 + Math.random() * 40;
            const top = Math.random() * 60;
            const delay = -Math.random() * 20;
            
            cloud.style.width = `${size}px`;
            cloud.style.height = `${size * 0.6}px`;
            cloud.style.top = `${top}%`;
            cloud.style.left = '-100px';
            cloud.style.animationDelay = `${delay}s`;
            
            cloudsContainer.appendChild(cloud);
        }
    }
}

// Función para efectos de hover en el girasol
function addInteractivity() {
    const sunflower = document.querySelector('.sunflower');
    if (!sunflower) return;

    sunflower.addEventListener('mouseenter', () => {
        sunflower.style.transition = 'transform 0.3s ease';
        sunflower.style.transform += ' scale(1.05)';
    });

    sunflower.addEventListener('mouseleave', () => {
        sunflower.style.transition = 'transform 0.3s ease';
        sunflower.style.transform = sunflower.style.transform.replace(' scale(1.05)', '');
    });

    // Efecto de click en la imagen del girasol
    sunflower.addEventListener('click', () => {
        const sunflowerImage = document.querySelector('.sunflower-image');
        
        if (sunflowerImage) {
            // Efecto de pulso al hacer click
            sunflowerImage.style.transform = 'translate(-50%, -50%) scale(1.15)';
            sunflowerImage.style.filter = 'contrast(1.2) brightness(1.15)';
            
            setTimeout(() => {
                sunflowerImage.style.transform = 'translate(-50%, -50%) scale(1)';
                sunflowerImage.style.filter = 'contrast(1.1) brightness(1.05)';
            }, 300);
        }
    });
}

// Función para optimizar rendimiento en móviles
function optimizeForMobile() {
    const isMobile = window.innerWidth <= 768;
    
    if (isMobile) {
        // Reducir la intensidad de las animaciones en móviles
        config.swayIntensity = 1;
        config.glowIntensity = 1.05;
        
        // Simplificar algunas animaciones
        const style = document.createElement('style');
        style.textContent = `
            .sunflower {
                animation-duration: 6s !important;
            }
            .petals {
                animation-duration: 4s !important;
            }
            .center {
                animation-duration: 3s !important;
            }
        `;
        document.head.appendChild(style);
    }
}

// Función para crear partículas de polen (efecto opcional)
function createPollenEffect() {
    const sunflower = document.querySelector('.sunflower');
    if (!sunflower) return;

    sunflower.addEventListener('click', () => {
        for (let i = 0; i < 5; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = '4px';
            particle.style.height = '4px';
            particle.style.backgroundColor = '#FFD700';
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '1000';
            
            const rect = sunflower.getBoundingClientRect();
            particle.style.left = `${rect.left + rect.width / 2}px`;
            particle.style.top = `${rect.top + rect.height / 2}px`;
            
            document.body.appendChild(particle);
            
            // Animar partícula
            const angle = (i / 5) * 2 * Math.PI;
            const distance = 50 + Math.random() * 30;
            const endX = rect.left + rect.width / 2 + Math.cos(angle) * distance;
            const endY = rect.top + rect.height / 2 + Math.sin(angle) * distance;
            
            particle.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${endX - rect.left - rect.width / 2}px, ${endY - rect.top - rect.height / 2}px) scale(0)`, opacity: 0 }
            ], {
                duration: 1000,
                easing: 'ease-out'
            }).onfinish = () => {
                particle.remove();
            };
        }
    });
}

// Función principal de inicialización
function initApp() {
    console.log('🌻 Inicializando aplicación del girasol...');
    
    // Crear elementos dinámicos
    createClouds();
    
    // Iniciar animaciones
    animateSunflower();
    animateCenter();
    
    // Configurar interactividad
    addInteractivity();
    
    // Optimizar para móviles
    optimizeForMobile();
    
    // Crear efectos de polen
    createPollenEffect();
    
    console.log('✨ ¡Aplicación inicializada correctamente!');
    
    // Mostrar mensaje especial después de 2 segundos
    setTimeout(showSpecialMessage, 2000);
}

// Función principal de inicialización
function init() {
    // Esperar a que el DOM esté completamente cargado
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
        return;
    }

    // Usar la nueva función de inicialización
    initApp();
}

// Función para manejar el redimensionamiento de ventana
window.addEventListener('resize', () => {
    optimizeForMobile();
});

// Inicializar cuando la página esté lista
init();

// Función para mostrar mensaje especial (opcional)
function showSpecialMessage() {
    const messages = [
        "¡Eres mi sol! ☀️",
        "Como este girasol, siempre miro hacia ti 🌻",
        "Tu sonrisa ilumina mis días 😊",
        "Eres la luz de mi vida ✨"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    // Crear elemento de mensaje temporal
    const messageEl = document.createElement('div');
    messageEl.textContent = randomMessage;
    messageEl.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(255, 215, 0, 0.9);
        color: #8B4513;
        padding: 10px 20px;
        border-radius: 20px;
        font-family: 'Dancing Script', cursive;
        font-size: 1.2rem;
        z-index: 1000;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        animation: fadeInOut 3s ease-in-out;
    `;
    
    // Agregar animación CSS
    if (!document.querySelector('#messageAnimation')) {
        const style = document.createElement('style');
        style.id = 'messageAnimation';
        style.textContent = `
            @keyframes fadeInOut {
                0%, 100% { opacity: 0; transform: translateX(-50%) translateY(-20px); }
                20%, 80% { opacity: 1; transform: translateX(-50%) translateY(0); }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(messageEl);
    
    // Remover mensaje después de la animación
    setTimeout(() => {
        messageEl.remove();
    }, 3000);
}

// Mostrar mensaje especial cada 30 segundos
setInterval(showSpecialMessage, 30000);
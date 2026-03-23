document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('sunflowers');
    
    // Posiciones relativas para los 3 girasoles gigantes
    // El grande en el centro superior, dos acompañantes a los lados
    const sunflowersData = [
        { left: '50%', bottom: '50%', scale: 1.3, delay: 0 },
        { left: '20%', bottom: '30%', scale: 0.85, delay: -2 },
        { left: '80%', bottom: '35%', scale: 0.95, delay: -4 }
    ];

    sunflowersData.forEach(data => {
        createSunflower(data.left, data.bottom, data.scale, data.delay);
    });

    function createSunflower(left, bottom, scale, delay) {
        const sunflower = document.createElement('div');
        sunflower.classList.add('sunflower');
        
        // Centramos el div de 200px con calc
        sunflower.style.left = `calc(${left} - 100px)`; 
        sunflower.style.bottom = `calc(${bottom} - 100px)`; 
        
        // Pasamos el factor de escala a una variable CSS para que la animación sway no lo sobreescriba
        sunflower.style.setProperty('--scale-factor', scale);
        sunflower.style.animationDelay = `${delay}s`;

        // Capa 1: 18 pétalos traseros (360 / 18 = 20 grados)
        for (let i = 0; i < 18; i++) {
            const petal = document.createElement('div');
            petal.classList.add('petal', 'layer1');
            const angle = i * 20;
            petal.style.transform = `rotate(${angle}deg)`;
            sunflower.appendChild(petal);
        }

        // Capa 2: 18 pétalos frontales intermedios rotados para cubrir huecos
        for (let i = 0; i < 18; i++) {
            const petal = document.createElement('div');
            petal.classList.add('petal', 'layer2');
            const angle = i * 20 + 10; // offset de 10 grados
            petal.style.transform = `rotate(${angle}deg)`;
            sunflower.appendChild(petal);
        }

        // Centro marrón oscuro del girasol
        const center = document.createElement('div');
        center.classList.add('center');
        sunflower.appendChild(center);

        container.appendChild(sunflower);
    }
    
    // Lógica del Temporizador (Exactamente como se pidió originalmente)
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 364);
    startDate.setHours(startDate.getHours() - 23);
    startDate.setMinutes(startDate.getMinutes() - 59);
    startDate.setSeconds(startDate.getSeconds() - 58);

    function updateTimer() {
        const now = new Date();
        const diff = now - startDate;
        
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / 1000 / 60) % 60);
        const seconds = Math.floor((diff / 1000) % 60);
        
        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
    }
    
    setInterval(updateTimer, 1000);
    updateTimer();
});

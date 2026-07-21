// script.js

const kaffekoppEl = document.getElementById('kaffekopp');
const erKaffeTid = Math.random() < 0.25; 

if (erKaffeTid) {
    // Lag et tall for kaffemaskin bildet
    const bildeNummer = Math.floor(Math.random() * 1) + 1;
    
    kaffekoppEl.innerHTML = `<img src="bilde/kaffemaskin-${bildeNummer}.png" alt="Kaffemaskin" style="max-height: 150px; width: auto; display: block;" />`;
    
    kaffekoppEl.classList.add('synlig');
}

let litenKaffekopp;
if (typeof confetti.shapeFromText === 'function') {
    litenKaffekopp = confetti.shapeFromText({ text: '☕', scalar: 5 }); 
}

function skytKonfetti() {
    const skjermBredde = window.innerWidth;
    const skjermHoyde = window.innerHeight;

    const hastighet = Math.max(55, skjermHoyde / 12);
    const antall = skjermBredde > 1000 ? 300 : 150; 
    const konfettiFarger = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff'];

    function avfyrFraHjorne(xPos, yPos, vinkel) {
        // KONFETTI!!!!
        confetti({
            particleCount: antall,
            angle: vinkel,
            spread: 80,
            origin: { x: xPos, y: yPos },
            startVelocity: hastighet,
            ticks: 300,
            colors: konfettiFarger,
            shapes: ['square', 'circle']
        });

        // Med kaffekopper
        if (erKaffeTid && litenKaffekopp) {
            confetti({
                particleCount: Math.floor(antall / 6), 
                angle: vinkel,
                spread: 80,
                origin: { x: xPos, y: yPos },
                startVelocity: hastighet,
                ticks: 300,
                shapes: [litenKaffekopp],
                scalar: 4
            });
        }
    }

    // Konfetti fra hvert hjørne
    avfyrFraHjorne(0, 1, 60); 
    avfyrFraHjorne(1, 1, 120);
}

window.onload = function() {
    setTimeout(skytKonfetti, 10); 
};

document.body.addEventListener('click', skytKonfetti);
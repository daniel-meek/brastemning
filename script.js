// script.js

const kaffekoppEl = document.getElementById('kaffekopp');

// Sjanse for å vise kaffemaskin
const erKaffeTid = Math.random() < 0.25; 

if (erKaffeTid) {
    // Lag et tall for kaffemaskin bildet
    const bildeNummer = Math.floor(Math.random() * 5) + 1;
    
    kaffekoppEl.innerHTML = `<img src="bilde/kaffemaskin-${bildeNummer}.png" alt="Kaffemaskin" style="max-height: 300px; width: auto; display: block;" />`;
    kaffekoppEl.classList.add('synlig');

    // Sjanse for sur kaffe quote
    if (Math.random() < 0.5) {
        document.getElementById('sur-kaffe-quote').classList.add('vis');
    }
}

let litenKaffekopp;
if (typeof confetti.shapeFromText === 'function') {
    litenKaffekopp = confetti.shapeFromText({ text: '☕', scalar: 5 }); 
}

function skytKonfetti(event) {
    // Hindre konfetti-skudd hvis brukeren trykker på navigasjonen/banneret
    if (event && event.target.closest('.top-banner')) {
        return;
    }

    const skjermBredde = window.innerWidth;
    const skjermHoyde = window.innerHeight;

    const hastighet = Math.max(55, skjermHoyde / 12);
    //const antall = skjermBredde > 1000 ? 300 : 150; // Dynamisk antall konfettibiter basert på skjermbredde?
    const antall = 100;
    const konfettiFarger = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff'];

    // KONFETTI!!!
    function avfyrFraHjorne(xPos, yPos, vinkel) {
        confetti({
            particleCount: antall,
            angle: vinkel,
            spread: 60,
            origin: { x: xPos, y: yPos },
            startVelocity: hastighet,
            ticks: 300,
            colors: konfettiFarger,
            shapes: ['square', 'circle']
        });

        // Konfetti av kaffekopper
        if (erKaffeTid) {
            confetti({
                particleCount: Math.floor(antall / 6), 
                angle: vinkel,
                spread: 60,
                origin: { x: xPos, y: yPos },
                startVelocity: hastighet,
                ticks: 300,
                shapes: [litenKaffekopp],
                scalar: 4
            });
        }
    }

    avfyrFraHjorne(0, 1, 60); 
    avfyrFraHjorne(1, 1, 120);
}

window.onload = function() {
    setTimeout(skytKonfetti, 10); 
};

// Fortsatt avfyr konfetti ved klikk på siden
document.body.addEventListener('click', skytKonfetti);



// --- Baner meny ---
const menyKnapp = document.getElementById('meny-knapp');
const dropdownMeny = document.getElementById('dropdown-meny');

// Vis/skjul meny og aktiver knapp-effekt ved klikk på hamburgern
menyKnapp.addEventListener('click', function() {
    dropdownMeny.classList.toggle('vis');
    menyKnapp.classList.toggle('aktiv'); // Styrer inn-trykket knapp og bakgrunnsfarge
});

// Lukk menyen og nullstill knappen hvis man klikker et annet sted på siden
document.addEventListener('click', function(event) {
    if (!event.target.closest('.banner-hoyre')) {
        dropdownMeny.classList.remove('vis');
        menyKnapp.classList.remove('aktiv'); // Spretter knappen ut igjen
    }
});


// --- Maxwell Party ---
let klikkTider = [];
let erPartyMode = false;

document.body.addEventListener('click', function(event) {
    if (erPartyMode) return; 

    const naa = Date.now();
    klikkTider.push(naa);

    klikkTider = klikkTider.filter(tid => naa - tid < 2000);

    if (klikkTider.length >= 10) {
        erPartyMode = true;
        startParty();
    }
});

function startParty() {
    document.body.classList.add('party-time');

    // Start musikken
    const musikk = new Audio('bilde/maxwell_theme.mp3');
    musikk.play();

    // Maxwell gif'ene
    const maxwell = document.createElement('img');
    maxwell.id = 'maxwell-katt';
    maxwell.src = 'bilde/maxwell_1.gif'; 
    document.body.appendChild(maxwell);

    // Bytt mellom maxwell_1 og maxwell_2 
    let byttKatt = false;
    const kattIntervall = setInterval(() => {
        byttKatt = !byttKatt;
        maxwell.src = byttKatt ? 'bilde/maxwell_2.gif' : 'bilde/maxwell_1.gif';
    }, 3650);

    // Spotlights
    const spotlightsContainer = document.createElement('div');
    spotlightsContainer.id = 'spotlights';
    spotlightsContainer.innerHTML = `
        <div class="spotlight lys-1"></div>
        <div class="spotlight lys-2"></div>
        <div class="spotlight lys-3"></div>
        <div class="spotlight lys-4"></div>
    `;
    document.body.appendChild(spotlightsContainer);

    // Konfetti
    const konfettiIntervall = setInterval(() => {
        const skjermBredde = window.innerWidth;
        const skjermHoyde = window.innerHeight;
        const hastighet = Math.max(40, skjermHoyde / 15);
        
        const antallKanoner = Math.max(3, Math.floor(skjermBredde / 250));
        
        const farger = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff'];
        const innstillinger = {
            particleCount: Math.floor(60 / antallKanoner),
            spread: 50,
            startVelocity: hastighet,
            ticks: 200,
            colors: farger,
            shapes: ['square', 'circle'],
            zIndex: 150
        };

        for (let i = 1; i <= antallKanoner; i++) {
            const xPosisjon = i / (antallKanoner + 1); 
            const vinkel = 90 + ((xPosisjon - 0.5) * -40); 
            
            confetti({ ...innstillinger, origin: { x: xPosisjon, y: 1 }, angle: vinkel });
        }
    }, 400);

    // Avslutt party-modus når sangen er ferdig
    setTimeout(() => {
        // Stopp konfetti og bildebytte
        clearInterval(kattIntervall);
        clearInterval(konfettiIntervall);
        
        // Stopp musikken
        musikk.pause();
        musikk.currentTime = 0;
        
        // Fjern elementene fra skjermen
        maxwell.remove();
        spotlightsContainer.remove();
        
        // Fjern klassen og nullstill slik at det kan utløses på nytt
        document.body.classList.remove('party-time');
        klikkTider = [];
        erPartyMode = false;
    }, 28000);
}
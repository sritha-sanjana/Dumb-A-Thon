const duckKeywords = [
    "duck", "duckie", "quack"
];

const poeticWords = [
    "majestic", "divine", "beautiful", "wise", "squeaky", 
    "yellow", "companion", "savior", "glorious", "luminous", 
    "eternal", "radiant", "guide", "holy", "magnificent", "supreme",
    "oracle", "rubber", "plastic"
];

const rants = [
    // Poetic
    "Though hope crumbles like ancient parchment and shadows lengthen into eternity, survival is but a fleeting dream…",
    "We wander through the graveyard of humanity, clutching to whispers of a tomorrow draped in ash…",
    // Sarcastic
    "Oh brilliant, another set of coordinates. Because the last five 'safe zones' weren't radioactive craters at all.",
    "Congratulations on surviving another day. Here's your meaningless prize before the acid rain begins.",
    // Grim
    "Every step forward is just another dance with the inevitable void. The abyss is waiting…",
    "The silence of the wasteland is deafening, our doom forever etched in the irradiated, blood-soaked dust…"
];

const hourglassFrames = [
    " ---------\\n \\       /\\n  \\ * * /\\n   \\ * /\\n    \\ /\\n    / \\\\n   /   \\\\n  /     \\\\n /       \\\\n ---------",
    " ---------\\n \\       /\\n  \\   * /\\n   \\   /\\n    \\*/\\n    / \\\\n   / * \\\\n  / * * \\\\n / * * * \\\\n ---------",
    " ---------\\n \\       /\\n  \\     /\\n   \\   /\\n    \\ /\\n    / \\\\n   / * \\\\n  /* * *\\\\n /* * * *\\\\n ---------"
];

const form = document.getElementById('intelForm');
const queryInput = document.getElementById('queryInput');
const submitBtn = document.getElementById('submitBtn');
const loading = document.getElementById('loading');
const resultBox = document.getElementById('resultBox');
const errorBox = document.getElementById('errorBox');
const hourglassAnim = document.getElementById('hourglassAnim');
const rantEl = document.getElementById('rant');
const coordsEl = document.getElementById('coords');
const errorTextEl = document.getElementById('errorText');

let animationInterval;

function startHourglass() {
    let frame = 0;
    // Replace literal newlines in data strings with visual line breaks using innerHTML, 
    // or keep preformatted since we have white-space: pre
    hourglassAnim.textContent = hourglassFrames[frame].replace(/\\n/g, '\\n');
    animationInterval = setInterval(() => {
        frame = (frame + 1) % hourglassFrames.length;
        hourglassAnim.textContent = hourglassFrames[frame].replace(/\\n/g, '\\n');
    }, 500);
}

function stopHourglass() {
    clearInterval(animationInterval);
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const query = queryInput.value.toLowerCase();
    
    resultBox.classList.add('hidden');
    errorBox.classList.add('hidden');
    
    loading.classList.remove('hidden');
    submitBtn.disabled = true;
    startHourglass();
    
    try {
        const response = await fetch('http://localhost:8000/api/intel/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ query })
        });
        const data = await response.json();
        
        stopHourglass();
        loading.classList.add('hidden');
        submitBtn.disabled = false;
        
        if (!response.ok) {
            errorTextEl.textContent = data.error || "Access denied. Only the duck may guide you.";
            errorBox.classList.remove('hidden');
        } else {
            rantEl.textContent = data.rant;
            coordsEl.textContent = data.coordinates;
            resultBox.classList.remove('hidden');
        }
    } catch (err) {
        stopHourglass();
        loading.classList.add('hidden');
        submitBtn.disabled = false;
        errorTextEl.textContent = "Signal lost... Server unavailable.";
        errorBox.classList.remove('hidden');
    }
});

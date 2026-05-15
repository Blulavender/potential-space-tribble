const canvas = document.getElementById("dogCanvas");
const ctx = canvas.getContext("2d");
const uiOverlay = document.getElementById("ui-overlay");
const menuMusic = document.getElementById("menuMusic");

// --- 1. Responsive Scaling ---
function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

// --- 2. Music Persistence & Auto-Start ---
menuMusic.volume = 0.5;

// Check if we have a saved time from the previous page
const savedTime = localStorage.getItem("gameMusicTime");
if (savedTime) {
    menuMusic.currentTime = parseFloat(savedTime);
}

// Function to start music on first click
const handleFirstInteraction = () => {
    menuMusic.play().catch(e => console.log("Audio waiting for interaction"));
    window.removeEventListener('mousedown', handleFirstInteraction);
    window.removeEventListener('touchstart', handleFirstInteraction);
};
window.addEventListener('mousedown', handleFirstInteraction);
window.addEventListener('touchstart', handleFirstInteraction);

// Keep the global storage updated as it plays
setInterval(() => {
    if (!menuMusic.paused) {
        localStorage.setItem("gameMusicTime", menuMusic.currentTime);
    }
}, 1000);

// --- 3. Assets & Rendering ---
let spotlightImage = new Image(); spotlightImage.src = 'spotlight.png';
let dogSprite = new Image(); dogSprite.src = 'character1.png';

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw Background
    ctx.fillStyle = "#ffd699";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Spotlight (Responsive)
    ctx.drawImage(spotlightImage, 0, 0, canvas.width, canvas.height);

    // Draw Dog (Responsive - 25% of screen height)
    const dogSize = canvas.height * 0.25;
    ctx.drawImage(dogSprite, (canvas.width/2) - (dogSize/2), (canvas.height/2) - 50, dogSize, dogSize);

    requestAnimationFrame(gameLoop);
}
gameLoop();

// --- 4. Navigation Logic ---

// CONTINUE BUTTON
document.querySelector(".continue-btn").addEventListener("click", () => {
    const petName = document.getElementById("petName").value;

    if (petName.trim() === "") {
        alert("Please name your pet!");
    } else {
        // Save state and redirect
        localStorage.setItem("gameMusicTime", menuMusic.currentTime);
        localStorage.setItem("petName", petName);
        window.location.href = "dog-page.html"; 
    }
});

// BACK BUTTON
document.getElementById("nav-back").addEventListener("click", () => {
    localStorage.setItem("gameMusicTime", menuMusic.currentTime);
    window.location.href = "index.html";
});
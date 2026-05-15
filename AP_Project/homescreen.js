// --- Setup ---
let consoleOutput = document.getElementById("my_output");
export let canvas = document.getElementById("myCanvas");
export let context = canvas.getContext("2d");

export let WIDTH = 800;
export let HEIGHT = 1100;
canvas.width = WIDTH;
canvas.height = HEIGHT;

// --- Music Setup ---
let menuMusic = document.getElementById("menuMusic");
menuMusic.volume = 0.5;
menuMusic.loop = true; // Ensures the music keeps playing

// Logic to play music "automatically" on first interaction
const startMusic = () => {
    menuMusic.play()
        .then(() => {
            console.log("Music started!");
            // Once it starts, we stop listening for this event
            window.removeEventListener('mousedown', startMusic);
            window.removeEventListener('touchstart', startMusic);
        })
        .catch(e => {
            // This happens if the browser still blocks it
            console.log("Autoplay blocked, waiting for interaction...");
        });
};

// Listen for a click anywhere on the window to kick off the music
window.addEventListener('mousedown', startMusic);
window.addEventListener('touchstart', startMusic);

// --- Game State & Assets ---
let gameState = 'MENU'; 

const START_BTN = { x: 300, y: 750, w: 200, h: 150 };
const EXIT_BTN = { x: 20, y: 1000, w: 70, h: 80 };

function console_log(my_string) {
    consoleOutput.textContent += "\n>> " + my_string;
}

// Image Assets
let titleImage = new Image(); titleImage.src = 'image_03b9ec.png';
let startBtnImage = new Image(); startBtnImage.src = 'image_01fbb2.png';
let exitBtnImage = new Image(); exitBtnImage.src = 'image_01fbb3.png';
let characterImage1 = new Image(); characterImage1.src = 'character1.png';
let dogbutton = new Image(); dogbutton.src = 'dogbutton.png';
let characterImage2 = new Image(); characterImage2.src = 'character2.png';
let catButton = new Image(); catButton.src = 'catbutton.png';
let backgroundImage = new Image(); backgroundImage.src = 'background2.png';

// --- Rendering ---
function renderCanvas() {
    context.clearRect(0, 0, WIDTH, HEIGHT);

    if (gameState === 'MENU') {
        context.drawImage(titleImage, 90, 80, 620, 650);
        context.drawImage(startBtnImage, START_BTN.x, START_BTN.y, START_BTN.w, START_BTN.h);
        context.drawImage(exitBtnImage, EXIT_BTN.x, EXIT_BTN.y, EXIT_BTN.w, EXIT_BTN.h);
    }
}

// Update menu visually when images load
titleImage.onload = renderCanvas;
startBtnImage.onload = renderCanvas;

// --- Main Loop ---
function gameloop() {
    if (gameState === 'GAME') {
        context.clearRect(0, 0, WIDTH, HEIGHT);
        context.drawImage(backgroundImage, 0, 0, 800, 1100); 

        // Character 1 (Dog)
        context.drawImage(characterImage1, 50, 500, 200, 200);
        context.drawImage(dogbutton, 50, 650, 200, 250);

        // Character 2 (Cat)
        context.drawImage(characterImage2, 550, 500, 210, 200);
        context.drawImage(catButton, 550, 650, 200, 250);
        
        // NOTE: No music.play() here. It's handled by the startMusic function!
    }
    requestAnimationFrame(gameloop);
}
gameloop();

// --- Click Detection ---
canvas.addEventListener('mousedown', function (event) {
    let rect = canvas.getBoundingClientRect();
    
    // Scale mouse coordinates in case the canvas size was changed via CSS
    let scaleX = canvas.width / rect.width;
    let scaleY = canvas.height / rect.height;
    let mouseX = (event.clientX - rect.left) * scaleX;
    let mouseY = (event.clientY - rect.top) * scaleY;

    if (gameState === 'MENU') {
        // Start Button
        if (mouseX >= START_BTN.x && mouseX <= START_BTN.x + START_BTN.w &&
            mouseY >= START_BTN.y && mouseY <= START_BTN.y + START_BTN.h) {
            console_log("Start button clicked!");
            gameState = 'GAME';
        }

        // Exit Button
        if (mouseX >= EXIT_BTN.x && mouseX <= EXIT_BTN.x + EXIT_BTN.w &&
            mouseY >= EXIT_BTN.y && mouseY <= EXIT_BTN.y + EXIT_BTN.h) {
            gameState = 'EXIT';
            context.clearRect(0, 0, WIDTH, HEIGHT);
            context.fillStyle = "black";
            context.font = "48px Arial";
            context.fillText("Exiting...", 250, 500);
        }
    } 
    else if (gameState === 'GAME') {
        // Dog Button
        if (mouseX >= 50 && mouseX <= 250 && mouseY >= 650 && mouseY <= 900) {
            console_log("Dog selected!");
            menuMusic.pause();
            window.location.href = "dog-page.html";
        }

        // Cat Button
        if (mouseX >= 550 && mouseX <= 750 && mouseY >= 650 && mouseY <= 900) {
            console_log("Cat selected!");
            menuMusic.pause();
            window.location.href = "cat-page.html";
        }
    }
});
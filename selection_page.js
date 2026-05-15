// --- Setup ---
let consoleOutput = document.getElementById("my_output");
export let canvas = document.getElementById("myCanvas");
export let context = canvas.getContext("2d");

export let WIDTH = 800;
export let HEIGHT = 1100;
canvas.width = WIDTH;
canvas.height = HEIGHT;

// NEW: Track the game state
let gameState = 'MENU'; // Values: 'MENU', 'GAME'

// Button configuration
const START_BTN = {
        x: 300,
        y: 750,
        w: 200,
        h: 150,
};

const EXIT_BTN = {
        x: 20,
        y: 1000,
        w: 70,
        h: 80,
};

// Helper for console logging
function console_log(my_string) {
        consoleOutput.textContent += "\n>> " + my_string;
        }
        
// --- Image Loading ---
let titleImage = new Image();
titleImage.src = 'image_03b9ec.png';

let startBtnImage = new Image();
startBtnImage.src = 'image_01fbb2.png';

let exitBtnImage = new Image();
exitBtnImage.src = 'image_01fbb3.png'; // You can replace this with an actual exit button image if you have one

// Draw function updated to check the state
function renderCanvas() {
        // Clear canvas first
        context.clearRect(0, 0, WIDTH, HEIGHT);

        if (gameState === 'MENU') {
                // Draw Title Screen
                context.drawImage(titleImage, 90, 80, 620, 650);
                context.drawImage(startBtnImage, START_BTN.x, START_BTN.y, START_BTN.w, START_BTN.h);
                context.drawImage(exitBtnImage, EXIT_BTN.x, EXIT_BTN.y, EXIT_BTN.w, EXIT_BTN.h);
        }
        else if (gameState === 'GAME') {
                // Draw Game Screen
                /*context.fillStyle = "black";
                context.font = "48px Arial";
                context.fillText("Game Started!", 250, 500);
                */
               

                // --- Add your actual game code here ---
        }
        else if (gameState === 'EXIT') {
                // Draw Exit Screen
                context.fillStyle = "black";
                context.font = "48px Arial";
                context.fillText("Exiting...", 250, 500);
        }
}

// Ensure both load before drawing
titleImage.onload = renderCanvas;
startBtnImage.onload = renderCanvas;

// --- Click Detection ---
canvas.addEventListener('mousedown', function (event) {
        let rect = canvas.getBoundingClientRect();
        let mouseX = event.clientX - rect.left;
        let mouseY = event.clientY - rect.top;

        // Only check clicks if we are on the Menu
        if (gameState === 'MENU') {

                // Check Start Button
                if (mouseX >= START_BTN.x && mouseX <= START_BTN.x + START_BTN.w &&
                        mouseY >= START_BTN.y && mouseY <= START_BTN.y + START_BTN.h) {

                        console_log("Start button clicked!");
                        gameState = 'GAME';
                        renderCanvas();
                }

                // Check Exit Button (This is now safely inside the MENU check)
                if (mouseX >= EXIT_BTN.x && mouseX <= EXIT_BTN.x + EXIT_BTN.w &&
                        mouseY >= EXIT_BTN.y && mouseY <= EXIT_BTN.y + EXIT_BTN.h) {

                        console_log("Exit button clicked! Exiting game...");
                        gameState = 'EXIT';
                        renderCanvas();
                }
        }
});

//secondpage characters

let characterImage1 = new Image();
characterImage1.src = 'character1.png'; // Replace with your character image path
let dogbutton = new Image();
dogbutton.src = 'dogbutton.png';
//cat
let characterImage2 = new Image();
characterImage2.src = 'character2.png';
let catButton = new Image();
catButton.src = 'catbutton.png';

//background for second page
let backgroundImage = new Image();
backgroundImage.src = 'background2.png'; // Replace with your background image path


function gameloop() {
        if (gameState === 'GAME') {
                // Draw background       
                context.clearRect(0, 0, WIDTH, HEIGHT);
                context.drawImage(backgroundImage, 0, 0, 800, 1100); 

                //character 1
                context.drawImage(characterImage1, 50, 500, 200, 200)
                context.drawImage(dogbutton, 50, 650, 200, 250)
                //character 2
                context.drawImage(characterImage2, 550, 500, 210, 200)
                context.drawImage(catButton, 550, 650, 200, 250)

        }
        requestAnimationFrame(gameloop)
}

gameloop();

addEventListener('mousedown', function (event) {
        let rect = canvas.getBoundingClientRect();
        let mouseX = event.clientX - rect.left;
        let mouseY = event.clientY - rect.top;

        if (gameState === 'GAME') {
                // Check Dog Button
                if (mouseX >= 50 && mouseX <= 250 &&
                        mouseY >= 650 && mouseY <= 900) {
                        console_log("Dog button clicked!");

                        this.window.location.href = "dog-page.html"; // Redirect to dog page
                        // Add your dog character selection logic here
                }

                // Check Cat Button
                if (mouseX >= 550 && mouseX <= 750 &&
                        mouseY >= 650 && mouseY <= 900) {
                        console_log("Cat button clicked!");

                        this.window.location.href = "cat-page.html"; // Redirect to cat page
                        // Add your cat character selection logic here
                }
        }
});     
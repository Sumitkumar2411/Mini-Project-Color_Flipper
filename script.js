const body = document.body;
const colorSpan = document.querySelector('.color');
const randomBtn = document.getElementById('random');
const colorButtons = document.querySelectorAll('.color-btn');


function setColor(color) {
    body.style.backgroundColor = color;
    colorSpan.textContent = color;
}


// Function to generate a random color
function randomColor() {
    const red = Math.floor(Math.random() * 256);
    const green = Math.floor(Math.random() * 256);
    const blue = Math.floor(Math.random() * 256);
    const rgbColor = `rgb(${red}, ${green}, ${blue})`;
    setColor(rgbColor);
}
 
randomBtn.addEventListener('click', randomColor);

colorButtons.forEach(button => {
    button.addEventListener('click', () => {
        const color = button.dataset.color;
        setColor(color);
    });
});

// Set initial color
setColor('#FFFFFF');
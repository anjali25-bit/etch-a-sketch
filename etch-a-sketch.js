console.log("Hello World");

const container = document.getElementById("container");
const rainbowBtn = document.getElementById("rgbbutton");
const button = document.querySelector(".button");
const input = document.getElementById("gridInput");
const colorBtn= document.querySelector(".green");
const colorBtn2 = document.querySelector(".blue");
const colorBtn3 = document.querySelector(".red")
const colorBtn4 = document.querySelector(".yellow");
const colorBtn5 = document.querySelector(".orange");
const colorBtn6 = document.querySelector(".purple");
const colorBtn7 = document.querySelector(".pink");
const eraserBtn = document.querySelector(".eraser");

let rainbowMode = false;
let currentColor = "";

//Grid reset function
function resetGrid() {
    while (container.div) {
        container.removeChild(container.div);
    }
}

//Button color info below
rainbowBtn.addEventListener('click', e => {
    rainbowMode = !rainbowMode;
})

colorBtn.addEventListener ("click", e => {
    if (currentColor === "#228B22") {
        currentColor = "";
    } else {
        currentColor = "#228B22";
        rainbowMode = false;
    }
})

colorBtn2.addEventListener ("click", e => {
    if (currentColor === "blue") {
        currentColor = "";
    } else {
        currentColor = "blue";
        rainbowMode = false;
    }
})

colorBtn3.addEventListener ("click", e => {
    if (currentColor === "red") {
        currentColor = "";
    } else {
        currentColor = "red";
        rainbowMode = false;
    }    
})

colorBtn4.addEventListener ("click", e => {
    if (currentColor === "yellow") {
        currentColor = "";
    } else {
        currentColor = "yellow";
        rainbowMode = false;
    }
})

colorBtn5.addEventListener ("click", e => {
    if (currentColor === "orange") {
        currentColor = "";
    } else {
        currentColor = "orange";
        rainbowMode = false;

    }
})

colorBtn6.addEventListener ("click", e => {
    if (currentColor === "purple") { //checks if color is already purple
        currentColor = ""; //If it is, resets and clears the color 
    } else {
        currentColor = "purple"; // if not, returns the selected color (purple)
        rainbowMode = false; // disables rainbowMode so color can be selected and used ontop of it
    }
})

colorBtn7.addEventListener ("click", e => {
    if (currentColor === "pink") {
    currentColor = "";
    } else {
        currentColor = "pink";
        rainbowMode = false;
    }
    
})

eraserBtn.addEventListener ("click", e => {
    if (currentColor === "white") {
        currentColor = "";
    }    else {
        currentColor = "white";
        rainbowMode = false;
    }
})

//RGB color generator
 function getRandomColor() {
    const r = Math.floor(Math.random()*256);
    const g = Math.floor(Math.random()*256);
    const b = Math.floor(Math.random()*256);
    return `rgb(${r}, ${g}, ${b})`;
}

//Grid generator function
function gridGen(n) {
    resetGrid ();

for (let j = 0; j<n; j++) {
    for (let i = 0; i<n ;i++) {
        let div = document.createElement('div');
        div.classList.add("div");
        div.textContent=i+1;
        div.style.flex = `0 0 calc(100%/${n})`;

    //Color hover code here
        div.addEventListener('mouseover', e => {
        if (rainbowMode) { 
        div.style.backgroundColor = getRandomColor();
        } else if (currentColor !== "") {
            div.style.backgroundColor = currentColor;
        } else {
            div.style.backgroundColor = "white";
         } 
        });
                container.appendChild(div);
    }
}}

//DOM elements to reset the grid size
button.addEventListener ('click', function(e) {
    e.preventDefault();
    const inputValue = Number(gridInput.value);
    if (inputValue>=1 && inputValue <= 100) {
        gridGen(inputValue);
    }
    else {
        alert ('choose a number between 1-100');
    }
}
) 

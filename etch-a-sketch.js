console.log("Hello World");

const container = document.getElementById("container");
const rainbowBtn = document.getElementById("rgbbutton");
const button = document.querySelector(".button");
const input = document.getElementById(gridInput);
const colorBtn= document.querySelector(".green");

let rainbowMode = false;
let currentColor = "";

//Grid reset function
function resetGrid() {
    while (container.div) {
        container.removeChild(container.div);
    }
}


rainbowBtn.addEventListener('click', e => {
    rainbowMode = !rainbowMode;
})

colorBtn.addEventListener ("click", e => {
    if (currentColor === "#90EE90") {
        currentColor = "";
    } else {
        currentColor = "#90EE90";
        rainbowMode = false;
    }
})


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

        div.addEventListener('mouseover', e => {
        if (rainbowMode) { 
        div.style.backgroundColor = getRandomColor();
        } 
        else if (currentColor !== "") {
            div.style.backgroundColor = currentColor;
        }
        else { 
            div.style.backgroundColor = "white";
        }
     });
        div.addEventListener ('mouseover', e => {
            if (currentColor !== "") {
                div.style.backgroundColor = currentColor;
            } else {
                div.style.backgroundColor = "white";
            }
       
        })
                container.appendChild(div);

    }
}}


//RBG colour generator 



//Colour hover 
/*document.body.addEventListener('mouseover', e => {
  let div = e.target.closest('.div');
  if (!div) { return; }
  div.style.backgroundColor = 'black';
});

document.body.addEventListener('mouseleave', e => {
  let div = e.target.closest('.div');
  if (!div) { return; }
  div.style.backgroundColor = "#eee";
});
*/

//DOM elements to reset the grid

button.addEventListener ('click', function(e) {
    const inputValue = Number(gridInput.value);
    if (inputValue>=1 && inputValue <= 100) {
        gridGen(inputValue);
    }
    else {
        alert ('choose a number between 1-100');
    }
}
) 
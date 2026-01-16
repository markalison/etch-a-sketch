const container = document.querySelector("#container");
let gridSquare = document.createElement("div");
let isValid = false;
let squareOpacity = 0;

function makeGrid() {
    container.innerHTML = "";
    let numSquares;

    while (true) {
        numSquares = parseInt(prompt("Please choose a number between 1 and 100"));
        if (numSquares >= 1 && numSquares <= 100) break;
        alert("Please input a valid number");
    }
    
        for (let i = 1; i <= numSquares*numSquares; i++) {
            const gridSquare = document.createElement("div");
            container.appendChild(gridSquare);
            gridSquare.textContent = " ";
            gridSquare.style.width = `calc(100% / ${numSquares})`
            gridSquare.style.opacity = "0";
        }
        
    }

// for (let i = 1; i <= 16*16; i++) {
//     gridSquare = document.createElement("div");
//     container.appendChild(gridSquare)
//     gridSquare.textContent = " ";
//     // gridSquare.textContent = ".";
// }
const newGrid = document.querySelector("#new-grid");
newGrid.addEventListener("click", makeGrid);
const squares = document.querySelectorAll("div");
container.addEventListener("mouseover", (e) => {
    if (e.target !== container) {
        currOpacity = parseFloat(window.getComputedStyle(e.target).getPropertyValue("opacity"));
        currOpacity += 0.1;
        e.target.style.opacity = `${currOpacity}`
        e.target.style.backgroundColor = "black";
    }
});

    // square.addEventListener("mouseleave", () => {
    //     square.style.backgroundColor = "white";
    // })





// gridSquare.addEventListener("mouseenter", () => {
//     gridSquare.style.backgroundColor = "blue";
// })
const gridContainer = document.getElementById("gridContainer");
const rainbowBtn = document.getElementById("rainbowBtn");
const Red = document.getElementById("Red");
const Blue = document.getElementById("Blue");
const Green = document.getElementById("Green");
const changeSize = document.getElementById("changeSizeBtn")
const resetSize = document.getElementById("resetBtn")
let color = "black";



resetSize.addEventListener('click',()=> constructGrid());
changeSize.addEventListener('click', () => {
    let inputHeight = prompt("Enter the height (Max 100):");
    while (inputHeight > 100 || inputHeight < 1) {
        inputHeight = prompt("Too high! Enter height again (Max 100):");
    }
    let inputWidth = prompt("Enter the width (Max 100):");
    while (inputWidth > 100 || inputWidth < 1) {
        inputWidth = prompt("Too high! Enter width again (Max 100):");
    }
    constructGrid(inputHeight,inputWidth)
});
rainbowBtn.addEventListener('click', () => {
    color = "random";
});
function changeColor(newcolor){
    color = newcolor;
}
function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}
Red.addEventListener('click',()=> changeColor("Red"))
Blue.addEventListener('click',()=> changeColor("Blue"))
Green.addEventListener('click',()=> changeColor("Green"))
function constructGrid(height = 50, width = 50) {
    gridContainer.replaceChildren();
    for (let i = 0; i < width; i++) {
        const column = document.createElement("div");
        column.classList.add("row");
        gridContainer.appendChild(column);

        for (let j = 0; j < height; j++) {
            const cell = document.createElement("div");
            const cellSize = 500 / width; 
            cell.style.height = `${cellSize}px`;
            cell.style.width = `${cellSize}px`;
            cell.style.border = "1px solid #eee"; 
            column.appendChild(cell);
            cell.addEventListener('mouseenter', () => {
                if (color === "random") {
                    cell.style.backgroundColor = getRandomColor();
                } else {
                    cell.style.backgroundColor = color;
                }
            });
        }
    }
}
constructGrid();

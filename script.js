// 1. Select <h1> by id and change text content
let heading = document.getElementById("mainHeading");
heading.textContent = "Welcome to the DOM World!";

// 2. Select all <p> and change text color to blue
let allParagraphs = document.getElementsByTagName("p");
for (let i = 0; i < allParagraphs.length; i++) {
    allParagraphs[i].style.color = "blue";
}

// 3. Use querySelector to select first .container div and change background color
let divContainer = document.querySelector(".container");
divContainer.style.backgroundColor = "yellow";

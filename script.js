const gridBg = document.querySelector(".grid-bg"); // Finds the .grid-bg element in the HTML and stores it in a variable

window.addEventListener("pointermove", (e) => { // Listens for mouse/pointer movement anywhere in the window
  gridBg.style.setProperty("--x", `${e.clientX}px`); // Updates CSS variable --x to the pointer's horizontal screen position
  gridBg.style.setProperty("--y", `${e.clientY}px`); // Updates CSS variable --y to the pointer's vertical screen position
});

//window.addEventListener("DOMContentLoaded", () => {
//  alert("Warning: LOTS OF TEXT!!!");
//}); 



const warningModal = document.getElementById("warningModal");  // Grabs the modal backdrop element by its ID
const closeWarning = document.getElementById("closeWarning");  // Grabs the "Got it" button element by its ID

window.addEventListener("DOMContentLoaded", () => {  // Runs once the HTML document is parsed and ready
  warningModal.classList.add("is-open");       // Adds "is-open" to show the warning modal on page load  
});

closeWarning.addEventListener("click", () => {   // Listens for a click on the "Got it" button
  warningModal.classList.remove("is-open");  // Removes "is-open" to hide the warning modal
});
"use strict";
// a) Select #btn and #msg with querySelector
const btn = document.querySelector("#btn");
const msg = document.querySelector("#msg");
// Check both for null (satisfies --strict mode)
if (btn && msg) {
    // b) Declare a typed counter
    let count = 0;
    btn.addEventListener("click", (event) => {
        // Prevent form submission from reloading the page
        event.preventDefault();
        // c) Increase count and show "Clicked N times" in the paragraph
        count++;
        msg.textContent = `Clicked ${count} times`;
        // d) Toggle the class 'active' on the button
        btn.classList.toggle("active");
    });
}

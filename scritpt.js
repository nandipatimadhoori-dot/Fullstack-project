const buttons = document.querySelectorAll(".card button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        alert("Product added to cart!");
    });
});

const form = document.querySelector("form");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    alert("Message Sent Successfully!");

    form.reset();
});
window.onload = function () {
    alert("Welcome to Agricultural Information Hub!");
};

document.getElementById("contactForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Thank you! Your inquiry has been submitted successfully.");

    this.reset();
});

document.getElementById("year").innerHTML =
new Date().getFullYear();
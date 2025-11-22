const lista9 = document.getElementById("lista9");

lista9.addEventListener("click", function(event) {
    if (event.target.tagName === "LI") {
        event.target.remove();
    }
});

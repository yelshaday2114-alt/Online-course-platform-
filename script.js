const buttons = document.querySelectorAll(".course-card button");

buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        alert("Course selected! Start learning today.");
    });
});
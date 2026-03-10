const toggleBtn = document.getElementById("toggleBtn");
const body = document.body;

// Check saved theme
if(localStorage.getItem("theme") === "dark"){
    body.classList.add("dark-mode");
}

// Toggle theme
toggleBtn.addEventListener("click", () => {
    body.classList.toggle("dark-mode");

    if(body.classList.contains("dark-mode")){
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});
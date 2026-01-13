const playBtn = document.getElementById("play-btn");
const instructions = document.getElementById("instructions-btn");
const hoverMsg = document.getElementById("msg");

instructions.addEventListener("mouseenter", () => {
    hoverMsg.style.display = "block";
});

instructions.addEventListener("mouseleave", () => {
    hoverMsg.style.display = "none";
});



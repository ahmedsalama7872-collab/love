const envelope = document.querySelector(".envelope");

const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");

openBtn.addEventListener("click", function () {
    envelope.classList.add("open");
});

closeBtn.addEventListener("click", function () {
    envelope.classList.remove("open");
});
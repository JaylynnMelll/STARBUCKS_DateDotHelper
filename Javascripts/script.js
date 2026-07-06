const todayDate = document.getElementById("today-date");

const today = new Date();

todayDate.textContent = today.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
}
)
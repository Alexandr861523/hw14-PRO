const images = [
    "img/1.png",
    "img/2.png",
    "img/3.png",
    "img/4.png"
];

let currentIndex = 0;

const img = document.getElementById("sliderImage");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const dotsContainer = document.getElementById("dots");


images.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    dot.dataset.index = index;
    dotsContainer.appendChild(dot);
});


function updateSlider() {
    img.src = images[currentIndex];

    
    prevBtn.style.display = currentIndex === 0 ? "none" : "block";
    nextBtn.style.display = currentIndex === images.length - 1 ? "none" : "block";

    
    document.querySelectorAll(".dot").forEach(dot => {
        dot.classList.remove("active");

        if (Number(dot.dataset.index) === currentIndex) {
            dot.classList.add("active");
        }
    });
}


nextBtn.addEventListener("click", () => {
    currentIndex++;
    updateSlider();
});


prevBtn.addEventListener("click", () => {
    currentIndex--;
    updateSlider();
});


dotsContainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("dot")) {
        currentIndex = Number(e.target.dataset.index);
        updateSlider();
    }
});


updateSlider();
  const images = document.querySelectorAll(".gallery img");

let currentIndex = 0;

// Create 
// Lightbox
const lightbox = document.createElement("div");
lightbox.className = "lightbox";

lightbox.innerHTML = `
    <button class="close">&times;</button>
    <button class="prev">&#10094;</button>
    <img src="" alt="Preview">
    <button class="next">&#10095;</button>
`;

document.body.appendChild(lightbox);

const preview = lightbox.querySelector("img");

// Open Image
images.forEach((img, index) => {
    img.addEventListener("click", () => {
        currentIndex = index;
        showImage();
        lightbox.classList.add("active");
    });const images = document.querySelectorAll(".gallery img");

let currentIndex = 0;

// Create
});

// Show Image
function showImage() {
    preview.src = images[currentIndex].src;
}

// Next Image
lightbox.querySelector(".next").addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % images.length;
    showImage();
});

// Previous Image
lightbox.querySelector(".prev").addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage();
});

// Close Image
lightbox.querySelector(".close").addEventListener("click", () => {
    lightbox.classList.remove("active");
});

// Close on background click
lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove("active");
    }
});
// Image Category Filter

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const category = button.dataset.filter;

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        images.forEach(img => {

            if (category === "all" ||
                img.dataset.category === category) {

                img.classList.remove("hide");

            } else {

                img.classList.add("hide");
            }
        });
    });
});

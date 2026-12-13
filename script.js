const images = document.querySelectorAll(".gallery img");

const lightbox = document.createElement("dialog");

lightbox.style.cssText = `
    position: fixed;
    inset: 0;
    margin: auto;
    padding: 0;
    border: none;
    background: transparent;
    max-width: 95vw;
    max-height: 90vh;
    cursor: zoom-out;
`;

document.body.appendChild(lightbox);

const largeImage = document.createElement("img");

largeImage.style.cssText = `
    display: block;
    max-width: 90vw;
    max-height: 85vh;
    object-fit: contain;
`;

lightbox.appendChild(largeImage);

images.forEach(image => {
    image.tabIndex = 0;

    function openImage() {
        largeImage.src = image.src;
        largeImage.alt = image.alt;
        lightbox.showModal();
    }

    image.addEventListener("click", openImage);

    image.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            openImage();
        }
    });
});

lightbox.addEventListener("click", () => {
    lightbox.close();
});
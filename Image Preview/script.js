const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");

imageInput.addEventListener("change", showPreview);

function showPreview() {

    const file = imageInput.files[0];

    // No file selected

    if (!file) {

        preview.innerHTML = "<h3>No Image Selected</h3>";
        return;

    }

    // File type validation

    if (
        file.type !== "image/jpeg" &&
        file.type !== "image/png"
    ) {

        alert("Only JPG and PNG images are allowed.");

        imageInput.value = "";
        preview.innerHTML = "";

        return;

    }

    // File size validation (2MB)

    if (file.size > 2 * 1024 * 1024) {

        alert("Image size must be under 2MB.");

        imageInput.value = "";
        preview.innerHTML = "";

        return;

    }

    // Create temporary URL

    const imageURL = URL.createObjectURL(file);

    preview.innerHTML = `
        <img src="${imageURL}">
    `;

}
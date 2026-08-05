// Products Array

const products = [
    {
        name: "iPhone 16",
        category: "Mobile"
    },
    {
        name: "Samsung Galaxy",
        category: "Mobile"
    },
    {
        name: "MacBook Air",
        category: "Laptop"
    },
    {
        name: "HP Pavilion",
        category: "Laptop"
    },
    {
        name: "Sony Headphones",
        category: "Accessories"
    },
    {
        name: "Boat Earbuds",
        category: "Accessories"
    }
];

// Select Elements

const searchInput = document.getElementById("search");
const productContainer = document.getElementById("productContainer");

// Initial Render

renderProducts(products);

// Real-Time Search

searchInput.addEventListener("input", function () {
    const search = searchInput.value.toLowerCase();
    const filteredProducts = products.filter(function(product){
        return (
            product.name.toLowerCase().includes(search) ||
            product.category.toLowerCase().includes(search)
        );
    });
    renderProducts(filteredProducts);
});

// Render Function

function renderProducts(productArray){
    productContainer.innerHTML = "";
    productArray.forEach(function(product){
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
            <h3>${product.name}</h3>
            <p>${product.category}</p>
        `;
        productContainer.appendChild(card);
    });
}
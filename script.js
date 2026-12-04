/* 
 * File: script.js
 * Description: CRUD functionality and dynamic rendering for Boutique Douglass catalog
 */

// Constants in SNAKE_CASE
const STORAGE_KEY = "boutique_products_json";

// Initial real data array (No Lorem Ipsum)
const INITIAL_PRODUCTS = [
    { id: 1, title: "Vestido Elegante Marrón", price: "129,99 €", image: "img/brown-dress.jpg" },
    { id: 2, title: "Vestido Elegante Largo", price: "124,45 €", image: "img/long-dress.webp" },
    { id: 3, title: "Vestido Elegante Borgoña", price: "102,99 €", image: "img/burgundy-dress.webp" },
    { id: 4, title: "Vestido Elegante Violeta", price: "111,18 €", image: "img/violet-dress.jpg" },
    { id: 5, title: "Vestido Elegante Rojo", price: "90,66 €", image: "img/red-dress.webp" },
    { id: 6, title: "Vestido Elegante Azul", price: "97,45 €", image: "img/blue-dress.jpg" },
    { id: 7, title: "Vestido Corto Ruso", price: "98,87 €", image: "img/pink-dress.jpg" },
    { id: 8, title: "Vestido Largo de Noche", price: "160,98 €", image: "img/evening-dress.jpg" },
    { id: 9, title: "Vestido Amanda Violeta", price: "99,99 €", image: "img/amanda-dress.jpg" },
    { id: 10, title: "Vestido Largo Rojo", price: "105,99 €", image: "img/party-red-dress.jpg" }
];

// Load products from localStorage or initialize with default JSON data
let productList = JSON.parse(localStorage.getItem(STORAGE_KEY)) || INITIAL_PRODUCTS;

// DOM Elements in camelCase
const productContainer = document.getElementById("product-container");
const productForm = document.getElementById("product-form");
const productIdInput = document.getElementById("product-id");
const productTitleInput = document.getElementById("product-title");
const productPriceInput = document.getElementById("product-price");
const productImageInput = document.getElementById("product-image");

/* 
 * Function: renderProducts (Read Operation)
 * Description: Displays all products dynamically in the DOM
 */
function renderProducts() {
    productContainer.innerHTML = "";

    productList.forEach(product => {
        const articleElement = document.createElement("article");
        articleElement.className = "clothing-and-dresses-card";

        articleElement.innerHTML = `
            <img src="${product.image}" alt="${product.title}">
            <h3 class="card-title">${product.title}</h3>
            <p class="card-price">${product.price}</p>
            <button class="buy-button" type="button">Comprar</button>
            <div class="crud-actions" style="margin-top: 10px; display: flex; justify-content: center; gap: 10px;">
                <button type="button" class="edit-button" onclick="loadProductForEdit(${product.id})" style="padding: 5px 10px; background-color: #007bff; color: white; border: none; border-radius: 3px; cursor: pointer;">Editar</button>
                <button type="button" class="delete-button" onclick="deleteProduct(${product.id})" style="padding: 5px 10px; background-color: #dc3545; color: white; border: none; border-radius: 3px; cursor: pointer;">Eliminar</button>
            </div>
        `;

        productContainer.appendChild(articleElement);
    });

    // Save current state to localStorage in JSON format
    localStorage.setItem(STORAGE_KEY, JSON.stringify(productList));
}

/* 
 * Function: handleFormSubmit (Create & Update Operations)
 * Description: Handles form submission for adding or updating products
 */
function handleFormSubmit(event) {
    event.preventDefault();

    const id = productIdInput.value;
    const title = productTitleInput.value;
    const priceValue = productPriceInput.value + " €";
    const image = productImageInput.value;

    if (id) {
        // Update Operation (U)
        productList = productList.map(product => {
            if (product.id == id) {
                return { id: Number(id), title: title, price: priceValue, image: image };
            }
            return product;
        });
    } else {
        // Create Operation (C) stored in JSON format array
        const newProduct = {
            id: Date.now(),
            title: title,
            price: priceValue,
            image: image
        };
        productList.push(newProduct);
    }

    productForm.reset();
    productIdInput.value = "";
    renderProducts();
}

/* 
 * Function: loadProductForEdit
 * Description: Loads selected product data into form fields for editing
 */
function loadProductForEdit(id) {
    const productToEdit = productList.find(product => product.id === id);
    if (productToEdit) {
        productIdInput.value = productToEdit.id;
        productTitleInput.value = productToEdit.title;
        productPriceInput.value = parseFloat(productToEdit.price);
        productImageInput.value = productToEdit.image;
        
        // Scroll smoothly to admin form
        document.getElementById("admin-section").scrollIntoView({ behavior: "smooth" });
    }
}

/* 
 * Function: deleteProduct (Delete Operation)
 * Description: Removes a product from the list by its ID
 */
function deleteProduct(id) {
    productList = productList.filter(product => product.id !== id);
    renderProducts();
}

// Event Listeners
productForm.addEventListener("submit", handleFormSubmit);

// Initial render when page loads
document.addEventListener("DOMContentLoaded", renderProducts);






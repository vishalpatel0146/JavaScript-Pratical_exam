
// Get HTML Elements
const productForm = document.getElementById("productForm");
const titleInput = document.getElementById("title");
const priceInput = document.getElementById("price");
const imageInput = document.getElementById("image");
const categoryInput = document.getElementById("category");

const productList = document.getElementById("productList");

const searchInput = document.getElementById("search");
const filterInput = document.getElementById("filter");
const sortInput = document.getElementById("sort");

const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const formTitle = document.getElementById("formTitle");

// Get Products from Local Storage
let products = JSON.parse(localStorage.getItem("products")) || [];

let editId = null;


// Save Products to Local Storage
function saveProducts() {
    localStorage.setItem("products", JSON.stringify(products));
}


// CREATE PRODUCT
function addProduct(e) {
    e.preventDefault();

    const title = titleInput.value.trim();
    const price = Number(priceInput.value);
    const image = imageInput.value.trim();
    const category = categoryInput.value;

    // Validation
    if (!title || !price || price <= 0 || !image || !category) {
        alert("Please enter valid product details!");
        return;
    }

    // Edit Existing Product
    if (editId !== null) {

        const product = products.find(p => p.id === editId);

        if (product) {
            product.title = title;
            product.price = price;
            product.image = image;
            product.category = category;
        }

        alert("Product Updated Successfully!");

        editId = null;

        submitBtn.textContent = "Add Product";
        formTitle.textContent = "Add New Product";
        cancelBtn.hidden = true;

    } else {

        // Create New Product
        const newProduct = {
            id: Date.now().toString(),
            title: title,
            price: price,
            image: image,
            category: category
        };

        products.push(newProduct);

        alert("Product Added Successfully!");
    }

    // Save and Update
    saveProducts();

    productForm.reset();

    displayProducts();
}


// READ / DISPLAY PRODUCTS
function addProductToList(product) {

    const card = document.createElement("div");
    card.className = "product-card";

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.title;

    img.onerror = function () {
        img.onerror = null;
        img.src = "https://placehold.co/400x210?text=No+Image";
    };

    const info = document.createElement("div");
    info.className = "product-info";

    const name = document.createElement("h3");
    name.textContent = product.title;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = "₹" + Number(product.price).toFixed(2);

    const category = document.createElement("span");
    category.className = "category";
    category.textContent = product.category;

    const actions = document.createElement("div");
    actions.className = "actions";

    const editBtn = document.createElement("button");
    editBtn.className = "edit-btn";
    editBtn.textContent = "Edit";

    editBtn.addEventListener("click", function () {
        editProduct(product.id);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function () {
        deleteProduct(product.id);
    });

    actions.append(editBtn, deleteBtn);

    info.append(name, price, category, actions);

    card.append(img, info);

    productList.appendChild(card);
}


// DISPLAY ALL PRODUCTS
function displayProducts() {

    productList.innerHTML = "";

    let filteredProducts = [...products];

    // SEARCH BY TITLE
    const searchValue = searchInput.value.toLowerCase().trim();

    if (searchValue) {
        filteredProducts = filteredProducts.filter(product =>
            product.title.toLowerCase().includes(searchValue)
        );
    }

    // FILTER BY CATEGORY
    const categoryValue = filterInput.value;

    if (categoryValue) {
        filteredProducts = filteredProducts.filter(product =>
            product.category === categoryValue
        );
    }

    // SORT BY PRICE
    const sortValue = sortInput.value;

    if (sortValue === "low") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }

    if (sortValue === "high") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    // Empty Message
    if (filteredProducts.length === 0) {

        const emptyMessage = document.createElement("p");
        emptyMessage.className = "empty";
        emptyMessage.textContent = "No products found!";

        productList.appendChild(emptyMessage);

        return;
    }

    // Display Products
    filteredProducts.forEach(product => {
        addProductToList(product);
    });
}


// UPDATE / EDIT PRODUCT
function editProduct(id) {

    const product = products.find(p => p.id === id);

    if (!product) return;

    titleInput.value = product.title;
    priceInput.value = product.price;
    imageInput.value = product.image;
    categoryInput.value = product.category;

    editId = id;

    submitBtn.textContent = "Update Product";
    formTitle.textContent = "Edit Product";

    cancelBtn.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// DELETE PRODUCT
function deleteProduct(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    products = products.filter(product => product.id !== id);

    // If currently editing the deleted product
    if (editId === id) {
        resetForm();
    }

    saveProducts();

    displayProducts();

    alert("Product Deleted Successfully!");
}


// RESET FORM
function resetForm() {

    productForm.reset();

    editId = null;

    submitBtn.textContent = "Add Product";
    formTitle.textContent = "Add New Product";

    cancelBtn.hidden = true;
}


// EVENT LISTENERS

productForm.addEventListener("submit", addProduct);

searchInput.addEventListener("input", displayProducts);

filterInput.addEventListener("change", displayProducts);

sortInput.addEventListener("change", displayProducts);

cancelBtn.addEventListener("click", resetForm);


// LOAD PRODUCTS WHEN PAGE OPENS
displayProducts();

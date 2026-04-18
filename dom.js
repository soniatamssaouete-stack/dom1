function updateTotal() {
    let items = document.querySelectorAll(".cart-item");
    let total = 0;

    items.forEach(item => {
        let price = parseFloat(item.querySelector(".item-price").textContent);
        let quantity = parseInt(item.querySelector(".quantity").textContent);
        total += price * quantity;
    });

    document.querySelector("#total-price").textContent = total.toFixed(2) + " €";
}

// Boutons +
document.querySelectorAll(".plus-btn").forEach(btn => {
    btn.addEventListener("click", function () {
        let quantityElement = this.parentNode.querySelector(".quantity");
        let quantity = parseInt(quantityElement.textContent);
        quantityElement.textContent = quantity + 1;
        updateTotal();
    });
});

// Boutons -
document.querySelectorAll(".minus-btn").forEach(btn => {
    btn.addEventListener("click", function () {
        let quantityElement = this.parentNode.querySelector(".quantity");
        let quantity = parseInt(quantityElement.textContent);
        if (quantity > 1) {
            quantityElement.textContent = quantity - 1;
            updateTotal();
        }
    });
});

// Suppression
document.querySelectorAll(".delete-btn").forEach(btn => {
    btn.addEventListener("click", function () {
        this.closest(".cart-item").remove();
        updateTotal();
    });
});

// Like (cœur)
document.querySelectorAll(".like-btn").forEach(btn => {
    btn.addEventListener("click", function () {
        this.classList.toggle("liked");
    });
});

// Initialisation
updateTotal();

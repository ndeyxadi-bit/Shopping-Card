// Sélections
let plusBtns = document.querySelectorAll(".fa-plus-circle");
let minusBtns = document.querySelectorAll(".fa-minus-circle");
let deleteBtns = document.querySelectorAll(".fa-trash-alt");
let likeBtns = document.querySelectorAll(".fa-heart");
let total = document.querySelector(".total");

// ➕ Ajouter quantité
plusBtns.forEach(btn => {
    btn.addEventListener("click", function () {
        let quantity = btn.nextElementSibling;
        quantity.innerHTML++;
        updateTotal();
    });
});

// ➖ Diminuer quantité
minusBtns.forEach(btn => {
    btn.addEventListener("click", function () {
        let quantity = btn.previousElementSibling;
        if (quantity.innerHTML > 0) {
            quantity.innerHTML--;
        }
        updateTotal();
    });
});

// 🗑️ Supprimer produit
deleteBtns.forEach(btn => {
    btn.addEventListener("click", function () {
        btn.closest(".card-body").remove();
        updateTotal();
    });
});

// ❤️ Like
likeBtns.forEach(btn => {
    btn.addEventListener("click", function () {
        btn.classList.toggle("liked");
    });
});

// 💰 Calcul total
function updateTotal() {
    let products = document.querySelectorAll(".card-body");
    let sum = 0;

    products.forEach(product => {
        let price = product.querySelector(".unit-price").innerHTML;
        let quantity = product.querySelector(".quantity").innerHTML;

        price = parseInt(price); // enlever "$"

        sum += price * quantity;
    });

    total.innerHTML = sum + " $";
}
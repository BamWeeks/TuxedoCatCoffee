"use strict";

const getElement = selector => document.querySelector(selector);

const getSelectedProduct = src => {
    const products = {
        espresso: { name: "Espresso", price: 1.95 },
        latte: { name: "Latte", price: 2.95 },
        cappuccino: { name: "Cappuccino", price: 3.45 },
        coffee: { name: "Drip Coffee", price: 1.75 },
        biscotti: { name: "Biscotti", price: 1.95 },
        scone: { name: "Scone", price: 2.95 }
    };

    const name = src.split("/").pop().split(".")[0];
    return products[name];
};

document.addEventListener("DOMContentLoaded", () => {
    const images = document.querySelectorAll("#menu-list img");
    const order = getElement("#order");
    const totalDisplay = getElement("#total");

    let total = 0;

    for (const image of images) {
        const originalSrc = image.getAttribute("src");

        image.addEventListener("mouseenter", () => {
            image.src = image.id;
        });

        image.addEventListener("mouseleave", () => {
            image.src = originalSrc;
        });

        image.parentElement.addEventListener("click", event => {
            event.preventDefault();

            const product = getSelectedProduct(originalSrc);

            const option = document.createElement("option");
            option.textContent =
                "$" + product.price.toFixed(2) + " - " + product.name;

            order.appendChild(option);

            total += product.price;
            totalDisplay.textContent = "Total: $" + total.toFixed(2);
        });
    }

    getElement("#clear_order").addEventListener("click", () => {
        order.innerHTML = "";
        total = 0;
        totalDisplay.textContent = "";
    });

    getElement("#place_order").addEventListener("click", () => {
        window.location.href = "checkout.html";
    });
});
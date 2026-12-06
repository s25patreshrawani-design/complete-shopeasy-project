
// ShopEasy JavaScript

document.addEventListener("DOMContentLoaded", function () {

    // Get saved cart items
    let cartItems = [];

    try {
        cartItems = JSON.parse(
            localStorage.getItem("cartItems")
        ) || [];
    } catch (error) {
        cartItems = [];
    }

    // Update Cart Count
    function updateCartCount() {

        const cartLink = document.querySelector(
            '.navbar-nav a[href="cart.html"], .nav-links li:nth-child(4) a'
        );

        let count = cartItems.reduce(
            (total, item) => total + (Number(item.quantity) || 1),
            0
        );

        if (cartLink) {
            cartLink.innerText = "Cart (" + count + ")";
        }
    }

    // Save Cart
    function saveCart() {

        localStorage.setItem(
            "cartItems",
            JSON.stringify(cartItems)
        );

        updateCartCount();
    }

    // Add to Cart Buttons
    const addButtons = document.querySelectorAll(
        ".product-card button"
    );

    addButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const productCard = button.closest(".product-card");

            if (!productCard) {
                alert("Product card not found!");
                return;
            }

            // Get Product Name
            const nameElement = productCard.querySelector(
                ".card-title, h3, h5"
            );

            // Get Product Price
            const priceElement = productCard.querySelector(
                ".price, .text-muted"
            );

            if (!nameElement || !priceElement) {
                alert("Product name or price not found!");
                return;
            }

            const productName = nameElement.innerText.trim();

            const price = Number(
                priceElement.innerText.replace(/[^\d.]/g, "")
            );

            if (!productName || !Number.isFinite(price) || price <= 0) {
                alert("Please check product name and price!");
                return;
            }

            // Check Existing Product
            let existing = cartItems.find(
                item => item.name === productName
            );

            if (existing) {

                existing.quantity =
                    (Number(existing.quantity) || 1) + 1;

            } else {

                cartItems.push({
                    name: productName,
                    price: price,
                    quantity: 1
                });

            }

            // Save Updated Cart
            saveCart();

            // Button Animation
            button.innerText = "✓ Added";

            button.classList.remove("btn-warning");
            button.classList.add("btn-success");

            setTimeout(function () {

                button.innerText = "Add to Cart";

                button.classList.remove("btn-success");
                button.classList.add("btn-warning");

            }, 1500);

            alert(productName + " added to cart!");

        });

    });

    // Display Cart Count
    updateCartCount();

});

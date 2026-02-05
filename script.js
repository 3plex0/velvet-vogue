// Initialize cart count from storage on page load
document.addEventListener('DOMContentLoaded', () => {
    updateCartDisplay();
});

// Function to add items to cart
function addToCart() {
    let count = parseInt(localStorage.getItem('cartCount')) || 0;
    count++;
    localStorage.setItem('cartCount', count);
    
    updateCartDisplay();
    alert("Item added to cart! Total: " + count);
}

// Function to update the number shown in the header
function updateCartDisplay() {
    const cartCountElement = document.getElementById('cart-count');
    const displayCountElement = document.getElementById('display-count');
    
    let currentCount = localStorage.getItem('cartCount') || 0;
    
    if (cartCountElement) {
        cartCountElement.innerText = currentCount;
    }
    if (displayCountElement) {
        displayCountElement.innerText = currentCount;
    }
}

// Redirect to cart page
function openCart() {
    window.location.href = 'cart.html'; 
}

// Simple Form Validation for Contact Page
function validateForm() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    if (name === "" || email === "") {
        alert("Please fill in all fields.");
        return false;
    }
    
    alert("Thank you, " + name + "! Your message has been sent.");
    return true;
}

function processOrder(event) {
    event.preventDefault(); // Prevents the page from refreshing
    
    const name = document.getElementById('cust-name').value;
    const city = document.getElementById('city').value;
    
    // 1. Alert the user
    alert(`Thank you, ${name}! Your order to ${city} has been placed successfully.`);
    
    // 2. Clear the cart data
    localStorage.removeItem('cartCount');
    
    // 3. Redirect to home page
    window.location.href = 'index.html';
}


function processOrder(event) {
    event.preventDefault(); // Stop page refresh
    
    // Get form data (Optional: you can save this to a database later)
    const name = document.getElementById('cust-name').value;
    const city = document.getElementById('city').value;
    
    // 1. Clear the Shopping Cart
    localStorage.setItem('cartCount', 0);
    
    // 2. Redirect to the Success Page
    window.location.href = 'success.html';
}

function validateForm() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    if (name === "" || email === "" || message === "") {
        alert("Please fill in all fields, including your message.");
        return false;
    }
    
    alert("Thank you, " + name + "! Your message has been sent successfully.");
    return true; 
}

// Smooth page fade
document.addEventListener("DOMContentLoaded", () => {
    document.body.style.opacity = "0";
    document.body.style.transition = "opacity 0.6s ease";
    setTimeout(() => {
        document.body.style.opacity = "1";
    }, 100);
});

// Button click glow
document.querySelectorAll("button, .btn, .main-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        btn.style.boxShadow = "0 0 40px #a855f7";
        setTimeout(() => {
            btn.style.boxShadow = "";
        }, 300);
    });
});


function addToCart(name, price) {
    // 1. Get existing cart items
    let cart = JSON.parse(localStorage.getItem('cartItems')) || [];

    // 2. Add the new item (Name and Price only)
    cart.push({ name: name, price: price });

    // 3. Save to LocalStorage
    localStorage.setItem('cartItems', JSON.stringify(cart));
    localStorage.setItem('cartCount', cart.length);

    alert(name + " added to cart!");
}
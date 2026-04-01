document.addEventListener("DOMContentLoaded", function () {
  // Run on page load
  updateCartCount();
  loadCart();
});

//========================= Adding the product in the cart ======================================//
function addToCart(id) {
  //LocalStorage ensure that data is store even after the page load
  //Gets saved cart data from browser Returns String or null if empty

  // Json.parse convert the string into javascript array
  // || [] = null → fallback → [] = If no data exists
  //Get the old cart item
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  //Output:
  // cart = []
  // OR
  // cart = [product1, product2]

  //Find the product data using the provided id
  const product = products.find((p) => p.id === id);

  //Add product to the cart also check if the product is already exist then only update the Quantity
  if (cart.find((c) => c.id === id)) {
    product.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  //cart.pop(product);

  //Save back to the local storage
  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();
}

//========================= Update the cart ======================================//

function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  document.getElementById("cart-count").innerText = cart.length;
}

// Load Cart Data
function loadCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const container = document.getElementById("cart-items");

  let total = 0;
  container.innerHTML = "";

  cart.forEach((item, index) => {
    let itemTotal = item.price * item.quantity;
    total += itemTotal;

    container.innerHTML += `
      <div class="card">
        <img src="${item.image}" width="150">
        <h3>${item.name}</h3>
        <div>
        <p>⭐⭐⭐⭐⭐</p>
        <p>Price: ₹${item.price}</p>

        <button onclick="decreaseQty(${index})"><i class="fa-solid fa-trash"></i></button>
        <span>${item.quantity}</span>
        <button onclick="increaseQty(${index})"><i class="fa-solid fa-plus"></i></button>

        <p>Total: ₹${itemTotal}</p>
        </div>
      </div>
    `;
  });

  if (total === 0) {
    document.getElementById("total").innerHTML =
      `<h3>Your Cart is empty!!!!</h3>`;
  } else {
    document.getElementById("total").innerText = total;
  }
}

//Increase the Quantity
function increaseQty(index) {
  let cart = JSON.parse(localStorage.getItem("cart"));

  cart[index].quantity += 1;

  localStorage.setItem("cart", JSON.stringify(cart));

  loadCart();
}

//Decrease the Quantity
function decreaseQty(index) {
  let cart = JSON.parse(localStorage.getItem("cart"));

  cart[index].quantity -= 1;

  // Remove if quantity becomes 0
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  loadCart();
  updateCartCount();
}

//For checkout
function checkout() {

  let user = JSON.parse(localStorage.getItem("currentUser"));

  if (!user) {
    alert("Please login first!");
    window.location.href = "login.html";
    return;
  }
  
  let cart = JSON.parse(localStorage.getItem("cart"));
  if (cart != null) {
    localStorage.removeItem("cart");
    updateCartCount();
    window.location.href = "Success.html";
  } else {
    alert("Your Cart is Empty!!! Please add some item!!!");
  }
}

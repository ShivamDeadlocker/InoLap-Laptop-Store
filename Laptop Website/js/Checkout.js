//Store the current login user
let user = JSON.parse(localStorage.getItem("currentUser"));

const content = document.getElementById("card");

if (user) {
  content.innerHTML = `      
        <h2>Thank You for Your Purchase! ${user.name}</h2>
      <p>Your order has been placed successfully.</p>
            <button onclick="goHome()">Go to Home</button> `;
} else {
  content.innerHTML = `
        <h2>Thank You!</h2>
        <p>Your order has been placed successfully.</p>
        <button onclick="goHome()">Go to Home</button> `;
}

function goHome() {
  window.location.href = "Home.html";
}

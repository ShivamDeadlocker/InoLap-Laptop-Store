//Function for signup
function signup(e) {
  e.preventDefault();
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  
  let users = JSON.parse(localStorage.getItem("users")) || [];

  // Check if user already exists
  if (users.find((u) => u.email === email)) {
    alert("User already exists!");
    return;
  }

  users.push({ name, email, password });

  localStorage.setItem("users", JSON.stringify(users));

  alert("Signup successful!");
  window.location.href = "Login.html";
}

//Function for login
function login(e) {
  e.preventDefault();

  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    alert("Invalid credentials!");
    return;
  }

  // Save logged in user
  localStorage.setItem("currentUser", JSON.stringify(user));

  alert("Login successful!");
  window.location.href = "Home.html";
}

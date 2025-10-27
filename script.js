const ADMIN_USER = "admin";
const ADMIN_PASS = "admin";

let users = JSON.parse(localStorage.getItem("users")) || [];
let halls = JSON.parse(localStorage.getItem("halls")) || [];
let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

document.addEventListener("DOMContentLoaded", () => {
  if (!window.location.pathname.includes("login.html") &&
      !window.location.pathname.includes("register.html") &&
      !localStorage.getItem("loggedInUser")) {
    window.location.href = "login.html";
  }
});

function toggleLoginType() {
  const type = document.getElementById("loginType").value;
  const regLink = document.getElementById("registerLink");
  regLink.style.display = type === "admin" ? "none" : "block";
}

function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const type = document.getElementById("loginType").value;

  if (type === "admin") {
    if (username === ADMIN_USER && password === ADMIN_PASS) {
      localStorage.setItem("loggedInUser", "admin");
      window.location.href = "admin.html";
    } else {
      alert("Invalid admin credentials");
    }
    return;
  }

  const user = users.find(u => u.username === username && u.password === password);
  if (user) {
    localStorage.setItem("loggedInUser", username);
    window.location.href = "user.html";
  } else {
    alert("Invalid username or password");
  }
}

function register() {
  const username = document.getElementById("regUsername").value.trim();
  const password = document.getElementById("regPassword").value.trim();

  if (!username || !password) {
    alert("Please fill all fields");
    return;
  }

  if (users.find(u => u.username === username)) {
    alert("Username already exists");
    return;
  }

  users.push({ username, password });
  localStorage.setItem("users", JSON.stringify(users));
  alert("Registration successful! Please login.");
  window.location.href = "login.html";
}

function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "login.html";
}

function addHall() {
  const name = document.getElementById("hallName").value.trim();
  const city = document.getElementById("hallCity").value.trim();
  const location = document.getElementById("hallLocation").value.trim();

  if (!name || !city || !location) {
    alert("Please fill all fields");
    return;
  }

  halls.push({ name, city, location, available: true });
  localStorage.setItem("halls", JSON.stringify(halls));
  alert("Hall added successfully!");
  document.getElementById("hallForm").reset();
  displayHalls();
}

function displayHalls(filterCity = "", filterLocation = "") {
  const list = document.getElementById("hallList");
  if (!list) return;

  list.innerHTML = "";
  halls
    .filter(h => (!filterCity || h.city.toLowerCase().includes(filterCity.toLowerCase())) &&
                 (!filterLocation || h.location.toLowerCase().includes(filterLocation.toLowerCase())))
    .forEach((hall, index) => {
      const div = document.createElement("div");
      div.className = "hall-item";
      div.innerHTML = `
        <h3>${hall.name}</h3>
        <p><b>City:</b> ${hall.city}</p>
        <p><b>Location:</b> ${hall.location}</p>
        <p><b>Status:</b> ${hall.available ? "Available" : "Booked"}</p>
        ${window.location.pathname.includes("user.html") && hall.available ? 
          `<button onclick="bookHall(${index})">Book Now</button>` : ""}
      `;
      list.appendChild(div);
    });
}

function bookHall(index) {
  const hall = halls[index];
  if (!hall.available) {
    alert("This hall is already booked!");
    return;
  }

  const date = prompt("Enter Date of Function (YYYY-MM-DD):");
  const purpose = prompt("Enter Purpose:");
  const people = prompt("Enter Number of People:");
  const hours = prompt("Enter Number of Hours:");
  const contact = prompt("Enter Contact Details:");
  const address = prompt("Enter Address:");

  if (!date || !purpose || !people || !hours || !contact || !address) {
    alert("Please fill all booking details!");
    return;
  }

  bookings.push({
    hallName: hall.name,
    username: localStorage.getItem("loggedInUser"),
    date, purpose, people, hours, contact, address
  });
  localStorage.setItem("bookings", JSON.stringify(bookings));

  halls[index].available = false;
  localStorage.setItem("halls", JSON.stringify(halls));

  alert("Hall booked successfully!");
  displayHalls();
}

function showBookings() {
  const list = document.getElementById("bookingList");
  if (!list) return;

  list.innerHTML = "";
  if (bookings.length === 0) {
    list.innerHTML = "<p>No bookings yet.</p>";
    return;
  }

  bookings.forEach(b => {
    const div = document.createElement("div");
    div.className = "booking-item";
    div.innerHTML = `
      <h3>${b.hallName}</h3>
      <p><b>User:</b> ${b.username}</p>
      <p><b>Date:</b> ${b.date}</p>
      <p><b>Purpose:</b> ${b.purpose}</p>
      <p><b>People:</b> ${b.people}</p>
      <p><b>Hours:</b> ${b.hours}</p>
      <p><b>Contact:</b> ${b.contact}</p>
      <p><b>Address:</b> ${b.address}</p>
    `;
    list.appendChild(div);
  });
}

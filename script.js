// ---------------- TABS ---------------- //
const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach(button => {
  button.addEventListener("click", () => {

    tabButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    tabContents.forEach(content => content.classList.remove("active"));
    document.getElementById(button.dataset.tab).classList.add("active");
  });
});

// ---------------- LIGHTBOX ---------------- //
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img-display");
const closeBtn = document.querySelector(".close-lightbox");
const images = document.querySelectorAll(".lightbox-img");

images.forEach(img => {
  img.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
  });
});

closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});
// ---------------- DYNAMIC PRODUCT LOADING ---------------- //
const products = [
  {
    name: "Pink Summer Dress",
    image: "https://th.bing.com/th/id/OIP.TBs_O8p3mYd8CE4gYdC6agHaJ4?w=205&h=273&c=7&r=0&o=7&pid=1.7",
  },
  {
    name: "Floral Maxi Dress",
    image: "https://th.bing.com/th/id/OIP.7YpsQn6s-r5P-UQeCQ0cEgHaEF?w=336&h=185&c=7&r=0&o=7&pid=1.7",
  },
  {
    name: "Black Elegance Dress",
    image: "https://th.bing.com/th/id/OIP.UJDvZ2gesrH2UqQP0EoFxgHaD8?w=311&h=180&c=7&r=0&o=7&pid=1.7",
  }
];

// Load products dynamically
function loadProducts() {
  const container = document.getElementById("productList");
  container.innerHTML = "";

  products.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
      <img src="${product.image}">
      <h3>${product.name}</h3>
    `;

    container.appendChild(card);
  });
}

loadProducts();

// ---------------- SEARCH FILTER ---------------- //
document.getElementById("searchInput").addEventListener("keyup", function() {
  const searchText = this.value.toLowerCase();
  const cards = document.querySelectorAll(".product-card");

  cards.forEach(card => {
    const name = card.querySelector("h3").textContent.toLowerCase();
    card.style.display = name.includes(searchText) ? "block" : "none";
  });
});
// ---------------- DYNAMIC PRODUCT LOADING ---------------- //
const products = [
  {
    name: "Pink Summer Dress",
    image: "https://th.bing.com/th/id/OIP.TBs_O8p3mYd8CE4gYdC6agHaJ4?w=205&h=273&c=7&r=0&o=7&pid=1.7",
  },
  {
    name: "Floral Maxi Dress",
    image: "https://th.bing.com/th/id/OIP.7YpsQn6s-r5P-UQeCQ0cEgHaEF?w=336&h=185&c=7&r=0&o=7&pid=1.7",
  },
  {
    name: "Black Elegance Dress",
    image: "https://th.bing.com/th/id/OIP.UJDvZ2gesrH2UqQP0EoFxgHaD8?w=311&h=180&c=7&r=0&o=7&pid=1.7",
  }
];

// Load products dynamically
function loadProducts() {
  const container = document.getElementById("productList");
  container.innerHTML = "";

  products.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
      <img src="${product.image}">
      <h3>${product.name}</h3>
    `;

    container.appendChild(card);
  });
}

loadProducts();

// ---------------- SEARCH FILTER ---------------- //
document.getElementById("searchInput").addEventListener("keyup", function() {
  const searchText = this.value.toLowerCase();
  const cards = document.querySelectorAll(".product-card");

  cards.forEach(card => {
    const name = card.querySelector("h3").textContent.toLowerCase();
    card.style.display = name.includes(searchText) ? "block" : "none";
  });
});


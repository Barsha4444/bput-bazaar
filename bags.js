// Slideshow logic
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
}
setInterval(() => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}, 3000);

// Notebook product data
const products = [
  { id: 1, name: "Classic Bag", price: 429, desc: "Hardcover ruled notebook", img: "bag 2.png" },
  { id: 2, name: "Spiral Bag", price: 399, desc: "Flexible spiral-bound pages", img: "bag 3.png" },
  { id: 3, name: "Eco Bag", price: 489, desc: "Recycled paper, lightweight", img: "bag 5.png" },
  { id: 4, name: "Pocket Bag", price: 469, desc: "Compact size for quick notes", img: "bag1.png" },
  { id: 5, name: "Grid Bag", price: 319, desc: "Graph paper for diagrams", img: "bag4.png" },
  { id: 6, name: "Softcover Bag", price: 609, desc: "Flexible cover, smooth pages", img: "b1.png" },
  { id: 7, name: "Art Bag", price: 449, desc: "Thick pages for sketching", img: "b2.png" },
  { id: 8, name: "Subject Bag", price: 339, desc: "Tabbed sections for subjects", img: "b3.png" },
  { id: 9, name: "Premium Bag", price: 459, desc: "Elegant design with bookmark", img: "b4.png" }
];

// Render notebook products
const grid = document.getElementById('productGrid');
products.forEach(product => {
  const div = document.createElement('div');
  div.className = 'product';
  div.innerHTML = `
    <img src="${product.img}" alt="${product.name}">
    <h3>${product.name}</h3>
    <p>₹${product.price}</p>
    <p>${product.desc}</p>
    <button onclick="addToCart('${product.name}', ${product.price})">Add to Cart</button>
    <form class="review-form" onsubmit="addReview(event, 'reviews${product.id}')">
      <input type="text" placeholder="Your Name" required />
      <textarea placeholder="Your Review" required></textarea>
      <button type="submit">Submit</button>
    </form>
    <div class="reviews" id="reviews${product.id}"></div>
  `;
  grid.appendChild(div);
});

// Review system
function addReview(e, reviewContainerId) {
  e.preventDefault();
  const form = e.target;
  const name = form.querySelector('input').value.trim();
  const comment = form.querySelector('textarea').value.trim();
  const container = document.getElementById(reviewContainerId);

  if (name && comment) {
    const reviewBox = document.createElement('div');
    reviewBox.className = 'review';
    reviewBox.innerHTML = `<strong>${name}</strong><p>${comment}</p>`;
    container.prepend(reviewBox);
    form.reset();
  }
}

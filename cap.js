// ---------------------------
// SLIDESHOW
// ---------------------------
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


// ---------------------------
// CAP PRODUCT DATA
// ---------------------------
const capProducts = [
  { id: 1, name: "Classic Cotton Cap", price: 299, desc: "Soft cotton cap with breathable fabric", img: "cap1.png" },
  { id: 2, name: "Snapback Cap", price: 349, desc: "Adjustable snapback for perfect fit", img: "cap2.png" },
  { id: 3, name: "Sports Mesh Cap", price: 399, desc: "Lightweight mesh for outdoor sports", img: "cap3.png" },
  { id: 4, name: "Denim Street Cap", price: 449, desc: "Trendy denim look for college wear", img: "cap4.png" },
  { id: 5, name: "Summer Breeze Cap", price: 329, desc: "Ultra light cap for hot days", img: "cap5.png" },
  { id: 6, name: "Runner’s Pro Cap", price: 459, desc: "Sweat-resistant, perfect for running", img: "cap6.png" },
  { id: 7, name: "Festival Printed Cap", price: 379, desc: "Colorful printed design for festivals", img: "cap7.png" },
  { id: 8, name: "Minimal White Cap", price: 299, desc: "Clean aesthetic for any outfit", img: "cap8.png" },
  { id: 9, name: "Black Edition Cap", price: 349, desc: "Bold black premium look", img: "cap9.png" }
];


// ---------------------------
// RENDER CAPS
// ---------------------------
const capGrid = document.getElementById('capGrid');

capProducts.forEach(product => {
  const div = document.createElement('div');
  div.className = 'cap-product';

  // Random color tag for cap designs
  const randomColor =
    ['#ff6b6b', '#4dabf7', '#51cf66', '#845ef7', '#ffa94d'][Math.floor(Math.random() * 5)];

  div.innerHTML = `
    <span class="color-tag" style="background:${randomColor}"></span>
    <img src="${product.img}" alt="${product.name}">
    <h3>${product.name}</h3>
    <p>₹${product.price}</p>
    <p>${product.desc}</p>

    <button onclick="addToCart('${product.name}', ${product.price})">Add to Cart</button>

    <form class="review-form" onsubmit="addReview(event, 'capReviews${product.id}')">
      <input type="text" placeholder="Your Name" required />
      <textarea placeholder="Your Review" required></textarea>
      <button type="submit">Submit</button>
    </form>

    <div class="reviews" id="capReviews${product.id}"></div>
  `;

  capGrid.appendChild(div);
});


// ---------------------------
// REVIEW SYSTEM
// ---------------------------
function addReview(e, reviewContainerId) {
  e.preventDefault();

  const form = e.target;
  const name = form.querySelector('input').value.trim();
  const comment = form.querySelector('textarea').value.trim();
  const container = document.getElementById(reviewContainerId);

  if (name && comment) {
    const reviewBox = document.createElement('div');
    reviewBox.className = 'review';

    reviewBox.innerHTML = `
      <strong>${name}</strong>
      <p>${comment}</p>
    `;

    container.prepend(reviewBox);
    form.reset();
  }
}


// OPTIONAL: DUMMY CART FUNCTION
function addToCart(name, price) {
  alert(`${name} added to cart for ₹${price}`);
}


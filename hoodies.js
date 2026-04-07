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

// Hoodie product data
const products = [
  { id: 1, name: "Classic Hoodie", price: 799, desc: "Warm fleece with college crest", img: "hoodie 3.png" },
  { id: 2, name: "Zip-Up Hoodie", price: 849, desc: "Stylish zip-up with soft lining", img: "hoodie 1.png" },
  { id: 3, name: "Graphic Hoodie", price: 899, desc: "Bold prints and vibrant colors", img: "graphhoodie.png" },
  { id: 4, name: "Oversized Hoodie", price: 999, desc: "Relaxed fit for cozy vibes", img: "ho4.png" },
  { id: 5, name: "Tech Hoodie", price: 1099, desc: "Smart fabric with phone pocket", img: "ho5.png" },
  { id: 6, name: "Rainproof Hoodie", price: 949, desc: "Water-resistant for monsoon", img: "ho6.png" },
  { id: 7, name: "Festival Hoodie", price: 879, desc: "Colorful for college fests", img: "ho7.png" },
  { id: 8, name: "Minimal Hoodie", price: 799, desc: "Sleek design with subtle branding", img: "ho8.png" },
  { id: 9, name: "Longline Hoodie", price: 899, desc: "Extended length for modern look", img: "ho2.png" },
  { id: 10, name: "Layered Hoodie", price: 999, desc: "Dual-layer style with contrast", img: "hooo.png" },
  { id: 11, name: "College Hoodie", price: 849, desc: "Official college hoodie edition", img: "ooooo.png" },
  { id: 12, name: "Pocket Hoodie", price: 799, desc: "Casual hoodie with kangaroo pocket", img: "hographic.png" }
];

// Render hoodie products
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

// Sample cart data (replace with actual cart logic)
const cartItems = [
  { name: "Classic Tee", qty: 2, price: 499 },
  { name: "Steel Bottle", qty: 1, price: 399 }
];

function renderOrderSummary() {
  const list = document.getElementById("orderItems");
  const totalDisplay = document.getElementById("orderTotal");
  let total = 0;

  cartItems.forEach(item => {
    const subtotal = item.qty * item.price;
    total += subtotal;

    const li = document.createElement("li");
    li.textContent = `${item.name} × ${item.qty} = ₹${subtotal}`;
    list.appendChild(li);
  });

  totalDisplay.textContent = total;
}

function placeOrder(e) {
  e.preventDefault();
  alert("✅ Order placed successfully!\nThank you for shopping with BPUT Bazaar.");
  // You can redirect or clear cart here
}

renderOrderSummary();

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function loadCart() {
  const tableBody = document.querySelector("#cartTable tbody");
  tableBody.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    let subtotal = item.price * item.quantity;
    total += subtotal;

    tableBody.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>
          <button onclick="changeQty(${index}, -1)">-</button>
          ${item.quantity}
          <button onclick="changeQty(${index}, 1)">+</button>
        </td>
        <td>₹${item.price}</td>
        <td>₹${subtotal}</td>
        <td><button onclick="removeItem(${index})">❌</button></td>
      </tr>
    `;
  });

  document.getElementById("cartTotal").textContent = total;
}

function changeQty(index, amount) {
  cart[index].quantity += amount;
  if (cart[index].quantity <= 0) cart[index].quantity = 1;
  saveCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

function checkout() {
  window.location.href = "checkout.html";
}

loadCart();


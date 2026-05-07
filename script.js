function updateSubtotal() {
  let total = 0;

  const items = document.querySelectorAll(".cart-item");

  items.forEach(item => {
    const price = parseFloat(item.querySelector(".price").textContent);
    const qty = parseInt(item.querySelector("input").value);

    total += price * qty;
  });

  document.querySelector(".cart-summary .price").textContent = total;
}

// Run when quantity changes
document.querySelectorAll("input").forEach(input => {
  input.addEventListener("change", updateSubtotal);
});

// Run on page load
updateSubtotal();
async function loadCart() {
  const res = await fetch("http://localhost:3000/cart");
  const data = await res.json();

  const cartList = document.querySelector(".cart-items");
  cartList.innerHTML = "";

  let total = 0;

  data.forEach(item => {
    total += item.price * item.quantity;

    cartList.innerHTML += `
      <li class="cart-item">
        <img src="${item.image}">
        <div>
          <h3>${item.name}</h3>
          <p class="price">${item.price}</p>
          <label>Qty:
            <input type="number" value="${item.quantity}" 
              onchange="updateQty(${item.id}, this.value)">
          </label>
          <button onclick="removeItem(${item.id})">Remove</button>
        </div>
      </li>
    `;
  });

  document.querySelector(".cart-summary .price").textContent = total;
}

async function updateQty(id, qty) {
  await fetch(`http://localhost:3000/cart/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ quantity: qty })
  });
  loadCart();
}

async function removeItem(id) {
  await fetch(`http://localhost:3000/cart/${id}`, {
    method: "DELETE"
  });
  loadCart();
}

loadCart();

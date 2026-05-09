const products = [
  { name: "Soap", price: 30 },
  { name: "Shampoo", price: 120 },
  { name: "Fruit", price: 50 },
  { name: "Milk", price: 40 },
  { name: "Bread", price: 25 },
  { name: "Rice", price: 60 },
  { name: "Sugar", price: 45 },
  { name: "Salt", price: 20 },
  { name: "Tea", price: 80 },
  { name: "Coffee", price: 150 },
  { name: "Oil", price: 200 },
  { name: "Butter", price: 90 },
  { name: "Cheese", price: 110 },
  { name: "Juice", price: 70 },
  { name: "Biscuits", price: 35 }
];

const searchInput = document.getElementById("search");
const suggestions = document.getElementById("suggestions");
const billItems = document.getElementById("bill-items");
const grandTotalEl = document.getElementById("grand-total");

let bill = [];

// Flexible search: matches anywhere in product name
searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  suggestions.innerHTML = "";
  if (query) {
    const matches = products.filter(p => p.name.toLowerCase().includes(query));
    matches.forEach(p => {
      const li = document.createElement("li");
      li.textContent = `${p.name} - ₹${p.price}`;
      li.addEventListener("click", () => {
        const qty = parseInt(prompt(`Enter quantity for ${p.name}:`), 10);
        if (!isNaN(qty) && qty > 0) {
          addToBill(p, qty);
        }
      });
      suggestions.appendChild(li);
    });
  }
});

function addToBill(product, qty) {
  const existing = bill.find(item => item.name === product.name);
  if (existing) {
    existing.qty += qty;
    existing.total = existing.qty * existing.price;
  } else {
    bill.push({ ...product, qty: qty, total: product.price * qty });
  }
  renderBill();
  searchInput.value = "";
  suggestions.innerHTML = "";
}

function removeFromBill(productName) {
  bill = bill.filter(item => item.name !== productName);
  renderBill();
}

function renderBill() {
  billItems.innerHTML = "";
  let grandTotal = 0;
  bill.forEach(item => {
    grandTotal += item.total;
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.name}</td>
      <td>₹${item.price}</td>
      <td>${item.qty}</td>
      <td>₹${item.total}</td>
      <td><button onclick="removeFromBill('${item.name}')">Remove</button></td>
    `;
    billItems.appendChild(row);
  });
  grandTotalEl.textContent = `Grand Total: ₹${grandTotal}`;
}

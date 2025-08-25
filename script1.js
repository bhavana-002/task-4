
const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    tabContents.forEach(tab => tab.classList.add("hidden"));
    document.getElementById(btn.dataset.tab).classList.remove("hidden");
  });
});


const subButtons = document.querySelectorAll(".sub-btn");
const portfolioSections = document.querySelectorAll(".portfolio-section");
const portfolioDisplay = document.getElementById("portfolio-display");

subButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    portfolioDisplay.classList.add("hidden");
    portfolioSections.forEach(sec => sec.classList.add("hidden"));
    document.getElementById(btn.dataset.sub).classList.remove("hidden");
  });
});


const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contactName").value;
    alert(`Thank you, ${name}! Your message has been sent ✅`);
    contactForm.reset();
  });
}


const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

if (addTaskBtn) {
  addTaskBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    const li = document.createElement("li");
    li.textContent = taskText;

    const delBtn = document.createElement("button");
    delBtn.textContent = "❌";
    delBtn.style.marginLeft = "10px";
    delBtn.addEventListener("click", () => li.remove());

    li.appendChild(delBtn);
    taskList.appendChild(li);
    taskInput.value = "";
  });
}

const products = [
  { name: "Smartphone", category: "Electronics", price: 699 },
  { name: "Laptop", category: "Electronics", price: 1200 },
  { name: "T-Shirt", category: "Clothing", price: 25 },
  { name: "Jeans", category: "Clothing", price: 45 },
  { name: "Java Programming", category: "Books", price: 40 },
  { name: "Novel - CEO Life", category: "Books", price: 15 },
];

const productTable = document.getElementById("productTable");
const filterCategory = document.getElementById("filterCategory");
const sortPrice = document.getElementById("sortPrice");

function renderProducts() {
  let filtered = [...products];

  
  if (filterCategory.value !== "All") {
    filtered = filtered.filter(p => p.category === filterCategory.value);
  }

  
  if (sortPrice.value === "low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortPrice.value === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  productTable.innerHTML = "";
  filtered.forEach(p => {
    const row = `<tr>
      <td>${p.name}</td>
      <td>${p.category}</td>
      <td>${p.price}</td>
    </tr>`;
    productTable.innerHTML += row;
  });
}

if (productTable) {
  renderProducts();
  filterCategory.addEventListener("change", renderProducts);
  sortPrice.addEventListener("change", renderProducts);
}

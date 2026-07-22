const form = document.getElementById("add-form");
const input = document.getElementById("item-input");
const searchInput = document.getElementById("search-input");
const list = document.getElementById("item-list");
const emptyMessage = document.getElementById("empty-message");
const noResultsMessage = document.getElementById("no-results-message");
const statsText = document.getElementById("stats-text");
const clearCompletedBtn = document.getElementById("clear-completed");

const STORAGE_KEY = "grocery-items";

// ------------------------------------------------------------
// Category auto-detection: keyword -> category
// A simple, readable way to tag items without asking the user
// to pick a category manually every time.
// ------------------------------------------------------------
const CATEGORIES = {
  produce: {
    label: "Produce",
    color: "#5c7a4e",
    keywords: [
      "apple",
      "banana",
      "orange",
      "lettuce",
      "tomato",
      "onion",
      "potato",
      "carrot",
      "pepper",
      "grape",
      "lemon",
      "lime",
      "avocado",
      "spinach",
      "cucumber",
      "broccoli",
      "mango",
      "berry",
      "berries",
      "garlic",
      "herb",
    ],
  },
  dairy: {
    label: "Dairy",
    color: "#6e8fa3",
    keywords: ["milk", "cheese", "yogurt", "yoghurt", "butter", "cream", "egg"],
  },
  bakery: {
    label: "Bakery",
    color: "#d9a441",
    keywords: [
      "bread",
      "bun",
      "bagel",
      "croissant",
      "muffin",
      "cake",
      "pastry",
      "roll",
    ],
  },
  meat: {
    label: "Meat",
    color: "#b5482f",
    keywords: [
      "chicken",
      "beef",
      "pork",
      "bacon",
      "sausage",
      "turkey",
      "fish",
      "salmon",
      "shrimp",
    ],
  },
};

function categorize(name) {
  const lower = name.toLowerCase();
  for (const key in CATEGORIES) {
    const category = CATEGORIES[key];
    if (category.keywords.some((word) => lower.includes(word))) {
      return { key, label: category.label, color: category.color };
    }
  }
  return { key: "other", label: "Other", color: "#8c8570" };
}

// ------------------------------------------------------------
// Persistence
// ------------------------------------------------------------
function loadItems() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  return [
    { id: 1, name: "Milk", bought: false },
    { id: 2, name: "Eggs", bought: false },
    { id: 3, name: "Bread", bought: true },
    { id: 4, name: "Bananas", bought: false },
  ];
}

function saveItems(itemsToSave) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(itemsToSave));
}

let items = loadItems();
let nextId = items.length ? Math.max(...items.map((i) => i.id)) + 1 : 1;
let searchTerm = "";

// ------------------------------------------------------------
// Rendering
// ------------------------------------------------------------
function renderItems() {
  const filtered = items.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  list.innerHTML = "";

  const hasItems = items.length > 0;
  const hasResults = filtered.length > 0;

  emptyMessage.classList.toggle("hidden", hasItems);
  noResultsMessage.classList.toggle(
    "hidden",
    !hasItems || hasResults || !searchTerm,
  );

  filtered.forEach((item) => {
    const category = categorize(item.name);

    const li = document.createElement("li");
    li.className = "item" + (item.bought ? " bought" : "");

    const checkbox = document.createElement("button");
    checkbox.type = "button";
    checkbox.className = "stamp-checkbox" + (item.bought ? " checked" : "");
    checkbox.setAttribute(
      "aria-label",
      item.bought ? "Mark as not picked up" : "Mark as picked up",
    );
    checkbox.addEventListener("click", () => toggleItem(item.id));

    const info = document.createElement("div");
    info.className = "item-info";
    info.addEventListener("click", () => toggleItem(item.id));

    const nameSpan = document.createElement("span");
    nameSpan.className = "item-name";
    nameSpan.textContent = item.name;

    const tag = document.createElement("span");
    tag.className = "category-tag";
    tag.style.setProperty("--tag-color", category.color);
    tag.textContent = category.label;

    info.appendChild(nameSpan);
    info.appendChild(tag);

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.setAttribute("aria-label", `Remove ${item.name}`);
    deleteBtn.textContent = "\u2715";
    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteItem(item.id);
    });

    li.appendChild(checkbox);
    li.appendChild(info);
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });

  updateStats();
}

function updateStats() {
  const total = items.length;
  const boughtCount = items.filter((i) => i.bought).length;
  statsText.textContent = `${boughtCount} of ${total} in cart`;
  clearCompletedBtn.classList.toggle("hidden", boughtCount === 0);
}

// ------------------------------------------------------------
// Actions
// ------------------------------------------------------------
function addItem(name) {
  items.push({ id: nextId++, name, bought: false });
  saveItems(items);
  renderItems();
}

function toggleItem(id) {
  const item = items.find((i) => i.id === id);
  if (item) item.bought = !item.bought;
  saveItems(items);
  renderItems();
}

function deleteItem(id) {
  items = items.filter((i) => i.id !== id);
  saveItems(items);
  renderItems();
}

function clearCompleted() {
  items = items.filter((i) => !i.bought);
  saveItems(items);
  renderItems();
}

// ------------------------------------------------------------
// Event listeners
// ------------------------------------------------------------
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = input.value.trim();
  if (!value) return;
  addItem(value);
  input.value = "";
});

searchInput.addEventListener("input", (e) => {
  searchTerm = e.target.value;
  renderItems();
});

clearCompletedBtn.addEventListener("click", clearCompleted);

renderItems();

const recipes = [
  { title: "Pasta", difficulty: "easy", time: 20 },
  { title: "Burger", difficulty: "easy", time: 25 },
  { title: "Biryani", difficulty: "hard", time: 60 },
  { title: "Salad", difficulty: "easy", time: 10 },
  { title: "Pizza", difficulty: "medium", time: 40 },
  { title: "Curry", difficulty: "medium", time: 35 },
  { title: "Soup", difficulty: "easy", time: 15 },
  { title: "Steak", difficulty: "hard", time: 50 }
];

let currentFilter = "all";
let currentSort = "none";

const recipeContainer = document.getElementById("recipe-container");
const filterButtons = document.querySelectorAll("[data-filter]");
const sortButtons = document.querySelectorAll("[data-sort]");

const filterByDifficulty = (list, level) =>
  list.filter(r => r.difficulty === level);

const filterByTime = (list, max) =>
  list.filter(r => r.time < max);

const applyFilter = (list, filter) => {
  switch (filter) {
    case "easy":
    case "medium":
    case "hard":
      return filterByDifficulty(list, filter);
    case "quick":
      return filterByTime(list, 30);
    default:
      return list;
  }
};

const sortByName = list =>
  [...list].sort((a, b) => a.title.localeCompare(b.title));

const sortByTime = list =>
  [...list].sort((a, b) => a.time - b.time);

const applySort = (list, sort) => {
  if (sort === "name") return sortByName(list);
  if (sort === "time") return sortByTime(list);
  return list;
};

const renderRecipes = list => {
  recipeContainer.innerHTML = "";
  list.forEach(r => {
    const card = document.createElement("div");
    card.className = "recipe-card";
    card.innerHTML = `
      <h3>${r.title}</h3>
      <p>Difficulty: ${r.difficulty}</p>
      <p>Time: ${r.time} mins</p>
    `;
    recipeContainer.appendChild(card);
  });
};

const updateActiveButtons = () => {
  filterButtons.forEach(b => {
    b.classList.toggle("active", b.dataset.filter === currentFilter);
  });
  sortButtons.forEach(b => {
    b.classList.toggle("active", b.dataset.sort === currentSort);
  });
};

const updateDisplay = () => {
  let result = applyFilter(recipes, currentFilter);
  result = applySort(result, currentSort);
  renderRecipes(result);
  updateActiveButtons();
};

filterButtons.forEach(btn =>
  btn.addEventListener("click", e => {
    currentFilter = e.target.dataset.filter;
    updateDisplay();
  })
);

sortButtons.forEach(btn =>
  btn.addEventListener("click", e => {
    currentSort = e.target.dataset.sort;
    updateDisplay();
  })
);

updateDisplay();

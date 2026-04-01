const loader = document.getElementById("loader");

const showLoader = () => loader.classList.remove("hidden");
const hideLoader = () => loader.classList.add("hidden");

const handleSearch = () => {
  const query = document.getElementById("searchInput").value;
  searchMeals(query);
};

const searchMeals = async (query) => {
  const container = document.getElementById("meals");

  showLoader();

  try {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${query}`);
    const data = await res.json();

    displayMeals(data.meals);
  } catch (error) {
    container.innerHTML = "Error fetching data 😢";
  }

  hideLoader();
};

const displayMeals = (meals) => {
  const container = document.getElementById("meals");

  if (!meals) {
    container.innerHTML = "No meals found!";
    return;
  }

  container.innerHTML = meals.map(meal => `
    <div class="meal-card">
      <img src="${meal.strMealThumb}" />
      <h3>${meal.strMeal}</h3>
    </div>
  `).join("");
};
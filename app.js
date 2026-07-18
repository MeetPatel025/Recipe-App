const searchBox = document.querySelector(".search-box");
const searchBtn = document.querySelector(".searchBtn");
const recipesContainer = document.querySelector(".recipes-container");
const recipeDetailsContent = document.querySelector(".recipe-details-content");
const recipeCloseBtn = document.querySelector(".recipe-close-btn");

const fetchRecipes = async (query) => {
    recipesContainer.innerHTML = "<h2>Fetching Recipes...</h2>";

    try {
        const data = await fetch(
            `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
        );

        const response = await data.json();

        recipesContainer.innerHTML = "";

        if (!response.meals) {
            recipesContainer.innerHTML = "<h2>No recipes found.</h2>";
            return;
        }

        response.meals.forEach((meal) => {
            const recipeDiv = document.createElement("div");
            recipeDiv.classList.add("recipe");

            recipeDiv.innerHTML = `
                <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                <h3>${meal.strMeal}</h3>
                <p><span>${meal.strArea}</span> Dish</p>
                <p>Belongs to <span>${meal.strCategory}</span> Category</p>
            `;

            const button = document.createElement("button");
            button.textContent = "View Recipe";

            recipeDiv.appendChild(button);

            button.addEventListener("click", () => {
                openRecipePopup(meal);
            });

            recipesContainer.appendChild(recipeDiv);
        });

    } catch (error) {
        recipesContainer.innerHTML =
            "<h2>Error fetching recipes. Please try again.</h2>";
        console.error(error);
    }
};

const fetchIngredients = (meal) => {
    let ingredientsList = "";

    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`];

        if (ingredient && ingredient.trim() !== "") {
            const measure = meal[`strMeasure${i}`];
            ingredientsList += `<li>${measure} ${ingredient}</li>`;
        }
    }

    return ingredientsList;
};

const openRecipePopup = (meal) => {
    recipeDetailsContent.innerHTML = `
        <h2 class="recipeName">${meal.strMeal}</h2>

        <div class="recipe-body">
            <h3>Ingredients:</h3>
            <ul class="recipeIngredients">
                ${fetchIngredients(meal)}
            </ul>

            <h3>Instructions:</h3>
            <p class="recipeInstructions">
                ${meal.strInstructions}
            </p>
        </div>
    `;

    recipeDetailsContent.parentElement.style.display = "block";
};

recipeCloseBtn.addEventListener("click", () => {
    recipeDetailsContent.parentElement.style.display = "none";
});

searchBtn.addEventListener("click", (e) => {
    e.preventDefault();

    console.log("Button clicked");

    const searchInput = searchBox.value.trim();
    console.log(searchInput);

    fetchRecipes(searchInput);
});
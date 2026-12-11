const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const mealContainer = document.getElementById("mealContainer");
const message = document.getElementById("message");
const showAllBtn = document.getElementById("showAllBtn");

let allMeals = [];
let showingAll = false;

// Search meals using TheMealDB API
async function searchMeals() {
    const searchTerm = searchInput.value.trim();

    if (searchTerm === "") {
        message.textContent = "Please enter a meal name!";
        mealContainer.innerHTML = "";
        showAllBtn.hidden = true;
        return;
    }

    // Clear previous results
    mealContainer.innerHTML = "";
    message.textContent = "Searching meals...";
    showAllBtn.hidden = true;
    allMeals = [];
    showingAll = false;

    try {
        const response = await fetch(
            `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(searchTerm)}`
        );

        if (!response.ok) {
            throw new Error("Unable to connect to the API.");
        }

        const data = await response.json();

        if (!data.meals) {
            message.textContent = "No meals found. Please try another name.";
            return;
        }

        allMeals = data.meals;

        message.textContent = `${allMeals.length} meal(s) found!`;

        // Display first 5 results
        displayMeals(allMeals.slice(0, 5));

        // Show All button if there are more than 5 results
        if (allMeals.length > 5) {
            showAllBtn.hidden = false;
        }

    } catch (error) {
        message.textContent = "Something went wrong. Please try again.";
        console.error(error);
    }
}

// Display meal cards
function displayMeals(meals) {
    mealContainer.innerHTML = "";

    meals.forEach(meal => {
        const mealCard = document.createElement("div");
        mealCard.className = "col-lg-4 col-md-6 col-sm-12";

        const mealInfo = document.createElement("div");
        mealInfo.className = "meal-card";

        const image = document.createElement("img");
        image.src = meal.strMealThumb;
        image.alt = meal.strMeal;

        const details = document.createElement("div");
        details.className = "meal-info";

        const title = document.createElement("h5");
        title.textContent = meal.strMeal;

        const category = document.createElement("p");
        category.textContent = "Category: " + (meal.strCategory || "Not available");

        const area = document.createElement("p");
        area.textContent = "Area: " + (meal.strArea || "Not available");

        const instructions = document.createElement("p");
        const shortInstructions = meal.strInstructions
            ? meal.strInstructions.substring(0, 100) + "..."
            : "No instructions available.";

        instructions.textContent = shortInstructions;

        const recipeLink = document.createElement("a");
        recipeLink.href = meal.strSource || meal.strYoutube || "#";
        recipeLink.target = "_blank";
        recipeLink.rel = "noopener noreferrer";
        recipeLink.className = "recipe-link";
        recipeLink.textContent = "View Recipe";

        details.appendChild(title);
        details.appendChild(category);
        details.appendChild(area);
        details.appendChild(instructions);
        details.appendChild(recipeLink);

        mealInfo.appendChild(image);
        mealInfo.appendChild(details);

        mealCard.appendChild(mealInfo);
        mealContainer.appendChild(mealCard);
    });
}

// Show all search results
showAllBtn.addEventListener("click", function () {
    showingAll = !showingAll;

    if (showingAll) {
        displayMeals(allMeals);
        showAllBtn.textContent = "Show Less";
    } else {
        displayMeals(allMeals.slice(0, 5));
        showAllBtn.textContent = "Show All";
    }
});

// Search button click
searchBtn.addEventListener("click", searchMeals);

// Search using Enter key
searchInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        searchMeals();
    }
});

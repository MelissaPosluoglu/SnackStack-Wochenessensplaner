/**
 * Switches the visibility of the meal plan card.
 */
function toggleMealPlan() {
    const mealPlanCard = document.getElementById('meal-plan');
    mealPlanCard.classList.toggle('hidden');
}

function selectAllItems() {
    const checkboxes = document.querySelectorAll('#shopping-list-items input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.checked = true;
    });
}

/**
 * Adds a new item to the shopping list.
 */
function addItem() {
    const ul = document.querySelector("#shopping-list ul");
    const li = document.createElement("li");
    li.innerHTML = '<input type="checkbox"> <input type="text" placeholder="Artikel hinzufügen...">';
    ul.appendChild(li);
}

/**
 * Deletes selected items from the shopping list.
 */
function deleteSelectedItems() {
    const ul = document.getElementById("shopping-list-items");
    const checkboxes = ul.querySelectorAll("input[type='checkbox']:checked");
    checkboxes.forEach(checkbox => {
        checkbox.parentElement.remove();
    });
}

document.getElementById("meal-type").addEventListener("change", updateTimeOptions);
updateTimeOptions();

let currentPortions = 4;
let recipes = [];
let filteredRecipes = [];

// Retrieves the base API URL
function getApiUrl() {
    return 'http://localhost:8000/api';
}

/**
 * Loads recipes from the server and updates the dropdown.
 */
function loadRecipes() {
    fetch(getApiUrl() + '/recipes')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP-Fehler! Status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            console.log("API-Antwort:", data);
            recipes = data;
            filteredRecipes = recipes;
            updateRecipeDropdown();
        })
        .catch(error => {
            console.error('Fehler beim Laden der Rezepte:', error);
            alert('Rezepte konnten nicht geladen werden. Überprüfen Sie die Backend-Verbindung.');
        });
}


/**
 * Updates the recipe dropdown with the filtered recipes.
 */
function updateRecipeDropdown() {
    const recipeDropdown = document.getElementById('recipe-name');
    recipeDropdown.innerHTML = '<option value="">Wähle ein Rezept...</option>';

    filteredRecipes.forEach(recipe => {
        const option = document.createElement('option');
        option.value = recipe.name;
        option.textContent = recipe.name;
        recipeDropdown.appendChild(option);
    });
    recipeDropdown.disabled = false;
}

/**
 * Filters recipes by the selected category.
 * @param {string} category - The selected category.
 */
function filterRecipesByCategory(category) {
    const recipeDropdown = document.getElementById('recipe-name');
    recipeDropdown.disabled = true;
    recipeDropdown.innerHTML = '<option value="">Wähle ein Rezept...</option>';

    if (category === "Alle Rezepte") {
        filteredRecipes = recipes;
        updateRecipeDropdown();
    } else if (category) {
        filteredRecipes = recipes.filter(recipe => recipe.categories.includes(category));
        updateRecipeDropdown();
    }
}

// Opens the about us popup by setting its display style to "flex".
function openTeamPopup() {
    document.getElementById("team-popup").style.display = "flex";
}

// Closes the team popup by setting its display style to "none".
function closeTeamPopup() {
    document.getElementById("team-popup").style.display = "none";
}
// When the logo is clicked, the `openTeamPopup` function is executed.
document.querySelector(".logo").addEventListener("click", openTeamPopup);


/**
 * Displays ingredients for the selected recipe.
 */
function displayIngredients() {
    // Element-Referenzen abrufen
    const selectedRecipeName = document.getElementById('recipe-name')?.value;
    const ingredientsList = document.getElementById('recipe-ingredients');
    const preparationTimeElement = document.getElementById('preparation-time');
    const difficultyElement = document.getElementById('difficulty');
    const stepsList = document.getElementById('recipe-steps');
    const nutrientsElement = document.getElementById('recipe-nutrients');

    if (!selectedRecipeName || !ingredientsList || !preparationTimeElement || !difficultyElement || !stepsList || !nutrientsElement) {
        console.error("Ein oder mehrere DOM-Elemente fehlen. Überprüfe deine HTML-Struktur.");
        return;
    }

    ingredientsList.innerHTML = "";
    preparationTimeElement.textContent = "";
    difficultyElement.textContent = "";
    stepsList.innerHTML = "";
    nutrientsElement.innerHTML = "";

    const selectedRecipe = recipes.find(recipe => recipe.name === selectedRecipeName);
    console.log("Ausgewähltes Rezept:", selectedRecipe);

    if (selectedRecipe) {
        if (selectedRecipe.ingredients?.length) {
            selectedRecipe.ingredients.forEach(ingredient => {
                const li = document.createElement('li');
                li.textContent = ingredient;
                ingredientsList.appendChild(li);
            });
        } else {
            ingredientsList.innerHTML = "<li>Keine Zutaten verfügbar</li>";
        }

        preparationTimeElement.textContent = `Zubereitungszeit⏱️: ${selectedRecipe.preparationTime || "nicht verfügbar"}`;
        difficultyElement.textContent = `Schwierigkeitsgrad🛠️: ${selectedRecipe.difficulty || "nicht verfügbar"}`;

        if (selectedRecipe.nutrients) {
            nutrientsElement.innerHTML = `
                <p>Kalorien🔥: ${selectedRecipe.nutrients.calories || 0} kcal</p>
                <p>Proteine💪: ${selectedRecipe.nutrients.proteins || 0} g</p>
                <p>Kohlenhydrate🍞: ${selectedRecipe.nutrients.carbs || 0} g</p>
                <p>Fette🥑: ${selectedRecipe.nutrients.fats || 0} g</p>
            `;
        } else {
            nutrientsElement.innerHTML = "<p>Keine Nährwerte verfügbar</p>";
        }

        if (selectedRecipe.preparationSteps?.length) {
            selectedRecipe.preparationSteps.forEach((step, index) => {
                const li = document.createElement('li');
                li.innerHTML = `<input type="checkbox" id="step-${index}"> ${step}`;
                stepsList.appendChild(li);
            });
        } else {
            stepsList.innerHTML = "<li>Keine Zubereitungsschritte verfügbar</li>";
        }
    } else {
        console.error("Rezept nicht gefunden:", selectedRecipeName);
        preparationTimeElement.textContent = "Rezept nicht gefunden";
    }

    document.addEventListener("DOMContentLoaded", () => {
        displayIngredients();
    });

}


/**
 * Displays a popup recommending a random recipe from a specific category.
 *
 * @param {string} category - category from which to select a recipe.
 */
function showRecommendationPopup(category) {
    const categoryRecipes = recipes.filter(recipe => recipe.categories.includes(category));

    if (categoryRecipes.length === 0) {
        alert("Keine weiteren Rezepte in dieser Kategorie verfügbar.");
        return;
    }

    const randomRecipe = categoryRecipes[Math.floor(Math.random() * categoryRecipes.length)];

    const popup = document.createElement('div');
    popup.style.position = 'fixed';
    popup.style.top = '50%';
    popup.style.left = '50%';
    popup.style.transform = 'translate(-50%, -50%)';
    popup.style.backgroundColor = '#fff';
    popup.style.padding = '20px';
    popup.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
    popup.style.borderRadius = '10px';
    popup.style.zIndex = '1000';
    popup.style.textAlign = 'center';

    popup.innerHTML = `
        <h2>Empfehlung!</h2>
        <p>Wir empfehlen dir das Rezept: <strong>${randomRecipe.name}</strong> aus der Kategorie <em>${category}</em>.</p>
        <button onclick="this.parentElement.remove()">Schließen</button>
    `;

    document.body.appendChild(popup);
}

let favoriteRecipes = [];

/**
 * Opens the weekly meal planner with the selected favorite recipe.
 * @param {string} recipeName - The name of the selected recipe.
 */
function openMealPlannerWithFavorite(recipeName) {
    const mealPlan = document.getElementById('meal-plan');
    mealPlan.classList.remove('hidden');
    mealPlan.scrollIntoView({ behavior: 'smooth', block: 'start' });

    const categoryDropdown = document.getElementById('recipe-category');
    categoryDropdown.value = "Alle Rezepte";
    filterRecipesByCategory("Alle Rezepte");

    const recipeDropdown = document.getElementById('recipe-name');
    recipeDropdown.value = recipeName;

    displayIngredients();
}

/**
 * Opens the favorite popup and sets up event listeners for each favorite recipe.
 */
function openFavoritePopup() {
    const favoritePopup = document.getElementById('favorite-popup');
    const favoriteList = document.getElementById('favorite-recipes-list');

    // Clear and populate the favorite list
    favoriteList.innerHTML = '';
    if (favoriteRecipes.length === 0) {
        favoriteList.innerHTML = '<li>Keine Favoriten gespeichert.</li>';
    } else {
        favoriteRecipes.forEach(recipe => {
            const li = document.createElement('li');
            li.textContent = recipe;

            // Add event listener for each recipe
            li.addEventListener('click', () => openMealPlannerWithFavorite(recipe));
            favoriteList.appendChild(li);
        });
    }

    // Show the popup
    favoritePopup.style.display = 'block';
}

/**
 * Closes the favorites popup.
 */
function closeFavoritePopup() {
    const favoritePopup = document.getElementById('favorite-popup');
    favoritePopup.style.display = 'none';
}

/**
 * Adds or removes a recipe from the favorites list.
 */
function toggleFavoriteRecipe() {
    const recipeName = document.getElementById('recipe-name').value;
    const favoriteIcon = document.getElementById('favorite-icon');

    if (favoriteRecipes.includes(recipeName)) {
        favoriteRecipes = favoriteRecipes.filter(recipe => recipe !== recipeName);
        favoriteIcon.src = 'images/heart-outline.png';
        alert(`${recipeName} wurde aus den Favoriten entfernt.`);
    } else {
        favoriteRecipes.push(recipeName);
        favoriteIcon.src = 'images/heart-filled.png';
        alert(`${recipeName} wurde zu den Favoriten hinzugefügt.`);
    }

    console.log('Aktuelle Favoriten:', favoriteRecipes);
}


/**
 * When the heart icon is clicked,event listener triggers the
 * `openFavoritePopup` function to display the favorites popup.
 */
document.querySelector('.favorite-icon img').addEventListener('click', openFavoritePopup);

// Updates the visibility and state of the favorite icon based on the selected recipe.
document.getElementById('recipe-name').addEventListener('change', () => {
    const recipeName = document.getElementById('recipe-name').value;
    const favoriteIcon = document.getElementById('favorite-icon');

    if (recipeName) {
        favoriteIcon.style.display = 'inline-block'; // Show the heart icon
        // Set heart icon state based on whether the recipe is a favorite
        favoriteIcon.src = favoriteRecipes.includes(recipeName)
            ? 'images/heart-filled.png' // Filled heart if favorite
            : 'images/heart-outline.png'; // Outline heart if not favorite
    } else {
        favoriteIcon.style.display = 'none'; // Hide the heart icon
    }
});


/**
 * Adds a recipe to a specific day.
 * @param {string} dayId - The ID of the day
 */
let mealCategoryCount = {}; // Object for tracking meals per category

function addRecipeToDay(dayId) {
    const recipeDropdown = document.getElementById('recipe-name');
    const timeDropdown = document.getElementById('time');
    const mealTypeDropdown = document.getElementById('meal-type');
    const categoryDropdown = document.getElementById('recipe-category');

    // Retrieve selected values
    const selectedRecipeName = recipeDropdown.value;
    const selectedTime = timeDropdown.value;
    const selectedMealType = mealTypeDropdown.value;
    const selectedCategory = categoryDropdown.value;

    // Input validation
    if (!selectedRecipeName) {
        alert("Bitte ein Rezept auswählen, bevor du es hinzufügst.");
        return;
    }

    if (!isValidTime(selectedTime)) {
        alert("Bitte eine gültige Uhrzeit im Format HH:MM angeben.");
        return;
    }

    if (!selectedMealType) {
        alert("Bitte eine Mahlzeit auswählen.");
        return;
    }

    // Find the selected recipe from the global recipe list
    const selectedRecipe = recipes.find(recipe => recipe.name === selectedRecipeName);
    if (!selectedRecipe) {
        alert("Das ausgewählte Rezept wurde nicht gefunden.");
        return;
    }

    const recipeContainer = document.getElementById(`${dayId}-recipes`);

    //Create a new recipe entry object
    const recipeEntry = {
        name: selectedRecipe.name,
        time: selectedTime,
        mealType: capitalize(selectedMealType),
        displayedCategory: selectedCategory,
        allCategories: selectedRecipe.categories,
        image:selectedRecipe.image
    };

    // Check existing recipes for duplicates
    let allRecipes = Array.from(recipeContainer.children).map(child => ({
        name: child.getAttribute('data-name'),
        time: child.getAttribute('data-time'),
        mealType: child.getAttribute('data-mealType'),
        displayedCategory: child.getAttribute('data-displayedCategory'),
        allCategories: child.getAttribute('data-allCategories')?.split(",") || [] ,
        image: child.querySelector('img')?.src || 'http://localhost:8000/images/default.jpg'
    }));

    if (allRecipes.some(recipe => recipe.name === recipeEntry.name && recipe.time === recipeEntry.time)) {
        alert("Dieses Rezept wurde bereits zu diesem Tag und dieser Uhrzeit hinzugefügt.");
        return;
    }

    // Add the new recipe entry and sort all recipes by time
    allRecipes.push(recipeEntry);
    allRecipes.sort((a, b) => a.time.localeCompare(b.time));

    // Update the recipe container with sorted entries
    recipeContainer.innerHTML = "";
    allRecipes.forEach(recipe => {
        const recipeDiv = document.createElement('div');
        recipeDiv.className = "recipe-entry";
        recipeDiv.setAttribute('data-name', recipe.name);
        recipeDiv.setAttribute('data-time', recipe.time);
        recipeDiv.setAttribute('data-mealType', recipe.mealType);
        recipeDiv.setAttribute('data-displayedCategory', recipe.displayedCategory);
        recipeDiv.setAttribute('data-allCategories', recipe.allCategories.join(","));
        recipeDiv.innerHTML = `
            <span>${recipe.name} (${recipe.time}) - <em>${recipe.displayedCategory}</em></span>
            <img src="${recipe.image}" width="80" height="80" />
            <button onclick="editRecipe('${dayId}', this)">Aktualisieren</button>
            <button onclick="deleteRecipeFromDay('${dayId}', this)">Löschen</button>
        `;
        recipeContainer.appendChild(recipeDiv);
    });

    // Update the meal category count and show a recommendation if a category reaches 3
    if (!mealCategoryCount[selectedCategory]) {
        mealCategoryCount[selectedCategory] = 0;
    }
    mealCategoryCount[selectedCategory]++;

    if (mealCategoryCount[selectedCategory] === 3) {
        showRecommendationPopup(selectedCategory);
    }
}

/**
 * Edits the time and meal of a recipe for a specific day.
 *
 * @param {string} dayId - The ID of the day container where the recipe is located.
 * @param {HTMLElement} buttonElement - The button element that triggered the edit action.
 */
function editRecipe(dayId, buttonElement) {
    const recipeEntry = buttonElement.parentElement;
    const currentName = recipeEntry.getAttribute('data-name');
    const currentTime = recipeEntry.getAttribute('data-time') || "00:00";
    const currentMealType = recipeEntry.getAttribute('data-mealType');

    // If the time is invalid, an alert is shown, and the function exits
    const newTime = prompt("Neue Uhrzeit eingeben (z. B. 14:00):", currentTime);

    if (!isValidTime(newTime)) {
        alert("Bitte eine gültige Uhrzeit im Format HH:MM eingeben.");
        return;
    }

    // If no meal type is provided, an alert is shown, and the function exits
    const newMealType = prompt("Neue Mahlzeit eingeben (Frühstück, Mittagessen, Abendessen, Desserts, Snacks):", currentMealType);

    if (!newMealType) {
        alert("Bitte eine Mahlzeit auswählen.");
        return;
    }

    // Validate if the meal type aligns with the selected time
    const isValid = validateMealTypeByTime(newTime, newMealType);
    if (!isValid) {
        alert(`Die Uhrzeit ${newTime} passt nicht zur Mahlzeit ${capitalize(newMealType)}.`);
        return;
    }

    // Update the recipe entry with the new time and meal type
    recipeEntry.setAttribute('data-time', newTime);
    recipeEntry.setAttribute('data-mealType', capitalize(newMealType));

    const recipeImage = recipeEntry.querySelector('img')?.src || 'http://localhost:8000/images/default.jpg';

    recipeEntry.innerHTML = `
    <span>${currentName} (${newTime}) - <em>${capitalize(newMealType)}</em></span>
    <img src="${recipeImage}" width="80" height="80" />
    <button onclick="editRecipe('${dayId}', this)">Aktualisieren</button>
    <button onclick="deleteRecipeFromDay('${dayId}', this)">Löschen</button>
`;


    sortRecipesByTime(dayId);
}

/**
 * Validates the format of a given time string.
 *
 * @param {string} time - The time string to validate (format: HH:MM).
 * @returns {boolean} - Returns true if the time is valid, otherwise false.
 */
function isValidTime(time) {
    const timeRegex = /^([01]?[0-9]|2[0-3]):([0-5][0-9])$/;
    return timeRegex.test(time);
}

/**
 * Validates if the time matches the meal type.
 * @param {string} time - The input time.
 * @param {string} mealType - The meal type.
 * @returns {boolean} True if valid, false otherwise.
 */
function validateMealTypeByTime(time, mealType) {
    const [hour] = time.split(':').map(Number);

    switch (mealType.toLowerCase()) {
        case "frühstück":
        case "fruehstueck":
            return hour >= 5 && hour < 12;
        case "mittagessen":
            return hour >= 12 && hour < 17;
        case "abendessen":
            return hour >= 17 && hour < 22;
        case "dessert":
            return hour >= 12 && hour < 22;
        case "snacks":
            return hour >= 5 && hour < 22;
        default:
            return false;
    }
}

/**
 * Sorts recipes by time for a specific day.
 * @param {string} dayId - The ID of the day.
 */
function sortRecipesByTime(dayId) {
    const recipeContainer = document.getElementById(`${dayId}-recipes`);
    const recipes = Array.from(recipeContainer.children);

    recipes.sort((a, b) => {
        const timeA = a.getAttribute('data-time');
        const timeB = b.getAttribute('data-time');
        return timeA.localeCompare(timeB);
    });

    recipeContainer.innerHTML = "";
    recipes.forEach(recipe => recipeContainer.appendChild(recipe));
}

/**
 * Capitalizes the first letter of a string.
 */
function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}
/**
 * Deletes a recipe from a specific day.
 * @param {string} dayId - The ID of the day.
 */
function deleteRecipeFromDay(dayId, buttonElement) {
    const recipeEntry = buttonElement.parentElement;
    recipeEntry.remove();
}

/**
 * Updates the available time options based on the selected meal type.
 */
function updateTimeOptions() {
    const timeSelect = document.getElementById("time");
    timeSelect.innerHTML = "";

    const mealType = document.getElementById("meal-type").value;
    let timeOptions = [];

    switch (mealType) {
        case "fruehstueck":
            timeOptions = ["05:00", "05:30", "06:00", "06:30", "07:00",
                "07:30", "08:00", "08:30", "09:00", "09:30",
                "10:00", "10:30", "11:00", "11:30", "12:00"];
            break;
        case "mittagessen":
            timeOptions = ["12:00", "12:30", "13:00", "13:30", "14:00",
                "14:30", "15:00", "15:30", "16:00"];
            break;
        case "abendessen":
            timeOptions = ["17:00", "17:30", "18:00", "18:30", "19:00",
                "19:30", "20:00", "20:30", "21:00"];
            break;
        case "dessert":
            timeOptions = [ "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
                "15:00", "15:30", "16:00", "16:30", "17:00",
                "17:30", "18:00", "18:30", "19:00", "19:30",
                "20:00", "20:30", "21:00", "21:30", "22:00"];
            break;
        case "snacks":
            timeOptions = ["05:00", "05:30", "06:00", "06:30", "07:00",
                "07:30", "08:00", "08:30", "09:00", "09:30",
                "10:00", "10:30", "11:00", "11:30", "12:00",
                "12:30", "13:00", "13:30", "14:00", "14:30",
                "15:00", "15:30", "16:00", "16:30", "17:00",
                "17:30", "18:00", "18:30", "19:00", "19:30",
                "20:00", "20:30", "21:00", "21:30", "22:00"];
            break;
    }

    timeOptions.forEach(time => {
        const option = document.createElement("option");
        option.value = time;
        option.textContent = time;
        timeSelect.appendChild(option);
    });
}

/**
 * Scales an ingredient based on a multiplication factor.
 * @param {string} ingredient - The ingredient in text format, including quantity and unit.
 * @param {number} factor - The factor by which the ingredient should be scaled.
 * @returns {string} The scaled ingredient.
 */
function scaleIngredient(ingredient, factor) {
    return ingredient.replace(/(\d+(\.\d+)?)/g, match => {
        return (parseFloat(match) * factor).toFixed(2);
    });
}

/**
 * Updates the number of portions and adjusts the ingredient list accordingly.
 * @param {number} change - The change in the number of portions (positive or negative).
 */
function updatePortions(change) {
    currentPortions = Math.max(2, Math.min(10, currentPortions + change));
    document.getElementById('portion-count').textContent = `${currentPortions} Portionen`;
    displayIngredients();
}

/**
 * Adds the ingredients of the selected recipe to the shopping list.
 */
function addIngredientsToList() {
    const selectedRecipeName = document.getElementById('recipe-name').value;
    const shoppingList = document.getElementById('shopping-list-items');

    const selectedRecipe = recipes.find(recipe => recipe.name === selectedRecipeName);

    if (!selectedRecipe) {
        alert("Das ausgewählte Rezept wurde nicht gefunden.");
        return;
    }

    selectedRecipe.ingredients.forEach(ingredient => {
        const normalizedIngredient = ingredient.toLowerCase().trim();

        // Check if the ingredient is already in the fridge
        const isInFridge = fridgeIngredients.some(fridgeIngredient => {
            const fridgeIngredientNormalized = fridgeIngredient.toLowerCase().trim();
            return (
                normalizedIngredient.includes(fridgeIngredientNormalized) ||
                fridgeIngredientNormalized.includes(normalizedIngredient)
            );
        });

        if (!isInFridge) {
            // Scale the ingredient and add it to the shopping list
            const scaledIngredient = scaleIngredient(ingredient, currentPortions / 4);
            addOrUpdateShoppingList(scaledIngredient, false);
        } else {
            console.log(`Zutat "${ingredient}" ist bereits im Kühlschrank und wird nicht zur Einkaufsliste hinzugefügt.`);
        }
    });
}

/**
 * Calculates cooking statistics based on the recipes in the weekly meal plan.
 */
function calculateCookingStatistics() {
        const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
        const statistics = {
            totalRecipes: 0,
            vegetarian: 0,
            vegan: 0,
            dessert:0,
            international: 0
        };

        days.forEach(day => {
            const recipeContainer = document.getElementById(`${day}-recipes`);
            const recipes = Array.from(recipeContainer.children);

            recipes.forEach(recipe => {
                statistics.totalRecipes += 1;

                const allCategories = recipe.getAttribute('data-allCategories')?.split(",") || [];

                if (allCategories.includes('Vegetarisch')) {
                    statistics.vegetarian += 1;
                }
                if (allCategories.includes('Vegan')) {
                    statistics.vegan += 1;
                }
                if (allCategories.includes('Dessert')) {
                    statistics.dessert += 1;
                }
                if (allCategories.includes('International')) {
                    statistics.international += 1;
                }
            });
        });

        displayCookingStatistics(statistics);
    }

/**
 * Displays the cooking statistics in a bar chart.
 * @param {Object} statistics - An object containing the calculated cooking statistics.
 */
function displayCookingStatistics(statistics) {
    const ctx = document.getElementById('statistics-chart').getContext('2d');
    if (window.cookingChart) window.cookingChart.destroy();

    window.cookingChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Gesamt', 'Vegetarisch', 'Vegan', 'Dessert', 'International'],
            datasets: [{
                label: 'Anzahl der Rezepte',
                data: [
                    statistics.totalRecipes,
                    statistics.vegetarian,
                    statistics.vegan,
                    statistics.dessert,
                    statistics.international,
                ],
                backgroundColor: ['#64b5f6', '#81c784', '#ffb74d', '#004d40', '#4fc3f7']
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: true,
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 32,
                    ticks: {
                        stepSize: 1,
                    }
                }
            }
        }
    });
}

/**
 * Opens the statistics modal and calculates the cooking statistics.
 */
function openStatisticsModal() {
    const statisticsModal = document.getElementById('statistics-modal');
    statisticsModal.classList.remove('hidden');
    statisticsModal.style.display = 'flex';
    calculateCookingStatistics();
}

/**
 * Closes the statistics modal.
 */
function closeStatisticsModal() {
    const statisticsModal = document.getElementById('statistics-modal');
    statisticsModal.classList.add('hidden');
    statisticsModal.style.display = 'none';
}

// Array to store ingredients that are currently in the fridge
let fridgeIngredients = [];


/**
 * Filters recipes based on the ingredients currently available in the fridge
 * and displays the matching recipes in the fridge recipe container.
 */
function filterRecipesByIngredients() {
    const inputIngredients = fridgeIngredients.map(ingredient => ingredient.toLowerCase());
    const recipesContainer = document.getElementById("fridge-recipes");
    recipesContainer.innerHTML = ""; // Clear previous recipe results

    const uniqueRecipes = recipes
        .map(recipe => {
            const recipeIngredients = recipe.ingredients.map(ing => ing.toLowerCase());
            const matchedIngredients = inputIngredients.filter(ing =>
                recipeIngredients.some(recipeIng => recipeIng.includes(ing))
            );
            const missingIngredients = recipeIngredients.filter(ing =>
                !inputIngredients.some(inputIng => ing.includes(inputIng))
            );

            return {
                ...recipe,
                matchCount: matchedIngredients.length,
                missingIngredients: missingIngredients.map(ing => capitalize(ing)), // Capitalize missing ingredients
                totalIngredients: recipeIngredients.length,
            };
        })
        .filter(recipe => recipe.matchCount > 0)
        .reduce((acc, current) => {
            const alreadyExists = acc.some(recipe => recipe.name === current.name);
            if (!alreadyExists) {
                acc.push(current);
            }
            return acc;
        }, [])
        .sort((a, b) => b.matchCount - a.matchCount || a.totalIngredients - b.totalIngredients);

    if (uniqueRecipes.length === 0) {
        const noResults = document.createElement("p");
        noResults.textContent = "Keine passenden Rezepte gefunden.";
        recipesContainer.appendChild(noResults);
    } else {
        uniqueRecipes.forEach(recipe => {
            const recipeElement = document.createElement("div");
            recipeElement.className = "recipe-entry";
            recipeElement.innerHTML = `
                <h4>${recipe.name}</h4>
                <p>${recipe.matchCount} von ${recipe.totalIngredients} Zutaten verfügbar</p>
                <p><strong>Fehlende Zutaten:</strong> ${recipe.missingIngredients.join(", ")}</p>
                <button class="add-to-shopping-list-button" onclick="addMissingIngredientsToShoppingList('${recipe.missingIngredients.join(",")}')">Fehlende Zutaten zur Einkaufsliste hinzufügen</button>
            `;
            recipeElement.addEventListener('click', () => openMealPlanWithRecipe(recipe.name)); // Wochenplaner nur bei Klick auf Rezept öffnen
            recipesContainer.appendChild(recipeElement);
        });
    }
}
function addMissingIngredientsToShoppingList(missingIngredients) {
    const ingredientList = missingIngredients.split(",").map(ing => ing.trim());
    ingredientList.forEach(ingredient => addOrUpdateShoppingList(ingredient, false));
    alert("Fehlende Zutaten wurden zur Einkaufsliste hinzugefügt.");
}

/**
 * Toggles the visibility of the fridge popup
 */
function toggleFridge() {
    const fridgePopup = document.getElementById('fridge-popup');
    if (fridgePopup.style.display === 'block') {
        fridgePopup.style.display = 'none';
    } else {
        fridgePopup.style.display = 'block';
    }
}

/**
 * Updates the list of filtered recipes based on the current fridge ingredients
 */
function updateFilteredRecipes() {
    filterRecipesByIngredients();
}

/**
 * Prompts the user to input an ingredient and adds it to the fridge ingredient list
 */
function addFridgeItem() {
    const ingredient = prompt("Zutat hinzufügen:");
    if (ingredient) {
        fridgeIngredients.push(ingredient.trim());
        updateFridgeList();
        updateFilteredRecipes();
    }
}

/**
 * Removes an ingredient from the fridge ingredient list by index
 *
 * @param index index of the ingredient to remove from the fridge ingredient list
 */
function removeFridgeItem(index) {
    fridgeIngredients.splice(index, 1);
    updateFridgeList();
    updateFilteredRecipes();
}

/**
 * Updates the list of fridge ingredients displayed in the fridge popup
 */
function updateFridgeList() {
    const fridgeList = document.getElementById("fridge-items");
    fridgeList.innerHTML = "";

    fridgeIngredients.forEach((ingredient, index) => {
        const li = document.createElement("li");
        li.textContent = ingredient;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Löschen";
        deleteButton.onclick = () => {
            removeFridgeItem(index);
        };

        li.appendChild(deleteButton);
        fridgeList.appendChild(li);
    });

    updateFilteredRecipes();
}

/**
 * Makes the meal plan section visible, scrolls to it smoothly,
 * and automatically sets the recipe dropdown to the specified recipe
 *
 * @param recipeName name of the recipe to pre-select
 */
function openMealPlanWithRecipe(recipeName) {
    const mealPlan = document.getElementById('meal-plan');
    mealPlan.classList.remove('hidden');
    mealPlan.scrollIntoView({ behavior: 'smooth', block: 'start' });

    const categoryDropdown = document.getElementById('recipe-category');
    categoryDropdown.value = "Alle Rezepte";
    filterRecipesByCategory("Alle Rezepte");

    const recipeDropdown = document.getElementById('recipe-name');
    recipeDropdown.value = recipeName;
    displayIngredients();
}


/**
 * Closes the fridge popup by setting its display style to 'none'.
 */
function closeFridgePopup() {
    const fridgePopup = document.getElementById('fridge-popup');
    fridgePopup.style.display = 'none'; // Popup ausblenden
}

// Boolean flag to track whether the fridge popup is being dragged
let isDraggingFridge = false;
// Offset values to calculate the current position of the mouse
let offsetXFridge = 0;
let offsetYFridge = 0;
// Reference to the fridge popup element
const fridgePopup = document.getElementById('fridge-popup');

/**
 * Adds an event listener to the fridge popup to handle the start of dragging
 */
fridgePopup.addEventListener('mousedown', (e) => {
    isDraggingFridge = true;
    offsetXFridge = e.clientX - fridgePopup.offsetLeft;
    offsetYFridge = e.clientY - fridgePopup.offsetTop;
    fridgePopup.style.cursor = 'grabbing';
});

/**
 * Adds an event listener to the document to handle the movement of the fridge popup
 */
document.addEventListener('mousemove', (e) => {
    if (isDraggingFridge) {
        fridgePopup.style.left = `${e.clientX - offsetXFridge}px`;
        fridgePopup.style.top = `${e.clientY - offsetYFridge}px`;
    }
});

/**
 * Adds an event listener to the document to handle the end of dragging
 */
document.addEventListener('mouseup', () => {
    isDraggingFridge = false;
    fridgePopup.style.cursor = 'move';
});


/**
 * Adds an empty ingredient input row in the custom recipe form.
 */
function addCustomIngredient() {
    const ingredientsList = document.getElementById("custom-ingredients-list");
    const li = document.createElement("li");
    li.className = "ingredient-row";
    li.innerHTML = `
        <input type="text" class="custom-ingredient" placeholder="Zutat">
        <input type="text" class="custom-amount" placeholder="Menge (z. B. 200g)">
        <button class="delete-button" onclick="removeCustomIngredient(this)">Löschen</button>
    `;
    ingredientsList.appendChild(li);
}

/**
 * Removes an ingredient input row in the custom recipe form.
 * @param {HTMLElement} button - The button element clicked to remove the row.
 */
function removeCustomIngredient(button) {
    const li = button.parentElement;
    li.remove();
}

/**
 * Collects and submits the custom recipe data.
 */
function submitCustomRecipe() {
    const name = document.getElementById('custom-title').value.trim();
    const categories = document.getElementById('custom-category').value.split(',').map(c => c.trim());
    const preparationTime = document.getElementById('custom-preparation-time').value;
    const difficulty = document.getElementById('custom-difficulty').value;
    const ingredients = Array.from(document.querySelectorAll('.custom-ingredient')).map(el => el.value);
    const preparationSteps = Array.from(document.querySelectorAll('.step-description')).map(el => el.value.trim());
    const nutrients = {
        calories: parseFloat(document.getElementById('custom-calories').value) || 0,
        proteins: parseFloat(document.getElementById('custom-proteins').value) || 0,
        carbs: parseFloat(document.getElementById('custom-carbs').value) || 0,
        fats: parseFloat(document.getElementById('custom-fats').value) || 0
    };
    const image = document.getElementById('custom-image').files[0];

    if (!name || !categories.length || !preparationTime || !difficulty || !ingredients.length || !preparationSteps.length || !image) {
        alert("Bitte fülle alle Felder aus.");
        return;
    }

    const reader = new FileReader();
    reader.onload = () => {
        const payload = {
            name,
            categories,
            preparationTime,
            difficulty,
            ingredients,
            preparationSteps,
            nutrients,
            image: reader.result
        };

        fetch('http://localhost:8000/api/recipes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })
            .then(response => response.json())
            .then(data => {
                alert('Rezept erfolgreich hinzugefügt!');
                loadRecipes();
            })
            .catch(error => {
                console.error('Fehler beim Hinzufügen des Rezepts:', error);
                alert('Fehler beim Hinzufügen des Rezepts.');
            });
    };

    reader.readAsDataURL(image);
}

/**
 * Adds a new step to the preparation steps list.
 */
function addStep() {
    const stepsList = document.getElementById("preparation-steps-list");
    const stepCount = stepsList.children.length + 1;

    const li = document.createElement("li");
    li.className = "step-row";
    li.innerHTML = `
        <span class="step-number">${stepCount}</span>
        <textarea class="step-description" placeholder="Beschreibung des Schritts..."></textarea>
        <button onclick="removeStep(this)" class="delete-button">Löschen</button>
    `;
    stepsList.appendChild(li);
}

/**
 * Removes a step from the preparation steps list.
 * @param {HTMLElement} button - The button element clicked to remove the step.
 */
function removeStep(button) {
    const li = button.parentElement;
    li.remove();
    updateStepNumbers();
}

/**
 * Updates the step numbers in the preparation steps list.
 */
function updateStepNumbers() {
    const stepsList = document.getElementById("preparation-steps-list");
    const steps = stepsList.children;

    for (let i = 0; i < steps.length; i++) {
        steps[i].querySelector('.step-number').textContent = i + 1;
    }
}

/**
 * Navigates to the custom recipe form section.
 */
function navigateToCustomRecipeForm() {
    document.getElementById("meal-plan").classList.add("hidden");
    const customRecipeForm = document.getElementById("custom-recipe-form");
    customRecipeForm.classList.remove("hidden");
    customRecipeForm.scrollIntoView({ behavior: "smooth", block: "start" });
}

/**
 * Navigates back to the meal plan section.
 */
function navigateToMealPlan() {
    const mealPlan = document.getElementById("meal-plan");
    document.getElementById("custom-recipe-form").classList.add("hidden");
    mealPlan.classList.remove("hidden");
    mealPlan.scrollIntoView({ behavior: "smooth", block: "start" });
}

/**
 * Adds or updates an ingredient in the shopping list.
 * @param {string} ingredient - The ingredient to be added or updated in the shopping list.
 */
function addOrUpdateShoppingList(ingredient, isFromFridge = false) {
    // Skip adding to the shopping list if the ingredient comes from the fridge
    if (isFromFridge) {
        console.warn(`Die Zutat "${ingredient}" stammt aus der Kühlschrankliste und wird nicht zur Einkaufsliste hinzugefügt.`);
        return;
    }

    const shoppingList = document.getElementById('shopping-list-items');
    const quantityPattern = /(\d+(\.\d+)?)(\s?(kg|g|l|ml|tl|el|bund|zweig|zehe|prise|blatt|scheiben|tasse))?/i;
    const match = ingredient.match(quantityPattern);

    // Extract the quantity, unit, and name of the ingredient
    let quantity = match && match[1] ? parseFloat(match[1]) : null;
    let unit = match && match[4] ? match[4].toLowerCase().trim() : "";
    let name = ingredient.replace(quantityPattern, '').trim();

    // Capitalize the first letter of the ingredient name
    name = name.charAt(0).toUpperCase() + name.slice(1);

    // Normalize units (e.g., convert "kg" to "g", "l" to "ml")
    if (unit) {
        switch (unit) {
            case 'kg':
                quantity *= 1000;
                unit = 'g';
                break;
            case 'l':
                quantity *= 1000;
                unit = 'ml';
                break;
        }
    }

    // Check if the ingredient already exists in the shopping list
    const existingItem = Array.from(shoppingList.children).find(li => {
        const itemNameElement = li.querySelector('.item-name');
        const itemUnitElement = li.querySelector('.item-unit');

        if (!itemNameElement) return false;

        const itemName = itemNameElement.textContent.trim().toLowerCase();
        const itemUnit = itemUnitElement ? itemUnitElement.textContent.trim().toLowerCase() : null;

        return itemName === name.toLowerCase() && (!unit || itemUnit === unit);
    });

    if (existingItem) {
        // Update the quantity if the ingredient already exists
        const currentQuantityElement = existingItem.querySelector('.item-quantity');
        if (currentQuantityElement && quantity !== null) {
            const currentQuantity = parseFloat(currentQuantityElement.textContent);
            const newQuantity = (currentQuantity + quantity).toFixed(2);
            currentQuantityElement.textContent = newQuantity;
        }
    } else {
        // Add the ingredient as a new item if it does not exist
        const li = document.createElement('li');
        if (quantity !== null) {
            li.innerHTML = `
                <input type="checkbox"> 
                <span class="item-quantity">${quantity}</span> 
                <span class="item-unit">${unit}</span> 
                <span class="item-name">${name}</span>`;
        } else {
            li.innerHTML = `
                <input type="checkbox"> 
                <span class="item-name">${name}</span>`;
        }
        shoppingList.appendChild(li);
    }
}

/**
 * This function creates calendar events for each day's recipes, based on the
 * selected start date and recipes added to the weekly calendar. The ICS file
 * can be imported into calendar applications like Google Calendar or Outlook.
 */
function exportToCalendar() {
    const weekStartDateInput = document.getElementById("week-start").value;
    if (!weekStartDateInput) {
        alert("Bitte ein Startdatum für die Woche auswählen.");
        return;
    }

    const weekStartDate = new Date(weekStartDateInput);
    const daysOfWeek = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

    let calendarData = "BEGIN:VCALENDAR\nVERSION:2.0\nCALSCALE:GREGORIAN\n";

    daysOfWeek.forEach((day, index) => {
        const dayRecipes = Array.from(document.getElementById(`${day}-recipes`).children);
        const currentDayDate = new Date(weekStartDate);
        currentDayDate.setDate(currentDayDate.getDate() + index); // Add days to the start date

        dayRecipes.forEach((recipe, recipeIndex) => {
            const recipeName = recipe.getAttribute("data-name");
            const recipeTime = recipe.getAttribute("data-time") || "05:00";


            const formattedDate = currentDayDate.toISOString().slice(0, 10).replace(/-/g, ""); // YYYYMMDD
            const formattedTime = recipeTime.replace(":", "") + "00"; // HHMMSS

            calendarData += `BEGIN:VEVENT\n`;
            calendarData += `UID:${day}-${recipeIndex}-${Date.now()}@example.com\n`;
            calendarData += `SUMMARY:Mahlzeit: ${recipeName}\n`;
            calendarData += `DESCRIPTION:Koche das Rezept ${recipeName} für den ${currentDayDate.toLocaleDateString("de-DE")}.\n`;
            calendarData += `DTSTART;TZID=Europe/Berlin:${formattedDate}T${formattedTime}\n`;
            calendarData += `DTEND;TZID=Europe/Berlin:${formattedDate}T${formattedTime}\n`;
            calendarData += `END:VEVENT\n`;
        });
    });

    calendarData += "END:VCALENDAR";


    const blob = new Blob([calendarData], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "wochenkalender.ics";
    link.click();
    URL.revokeObjectURL(url);

    alert("Ihr Wochenkalender wurde erfolgreich exportiert!");
}


/**
 * Array of daily challenges to display in the popup.
 */
    const challenges = [
        {
            text: "Ein bisschen Urlaubsstimmung gefällig? Koche diese Woche 3 internationale Gerichte deiner Wahl.",
            recommendation: "spanische Paella"
        },
        {
            text: "Probiere was Neues: Koche nur Gerichte, die du nicht kennst.",
            recommendation: "Bibimbap"
        },
        {
            text: "Wochenende: Gönn dir etwas, backe ein Dessert deiner Wahl.",
            recommendation: "Tiramisu"
        },
        {
            text: "Kein Fleisch - Teste unsere veganen/vegetarischen Wunder.",
            recommendation: "Mediterrane Gemüselasagne"
        },
        {
            text: "Sparfuchs - Verwende deine Reste und zaubere leckere Gerichte durch unsere Rückwärtssuche.",
            recommendation: "Gemüsereste-Pfanne"
        },
        {
            text: "Lust auf Netflix und Chill: Mache dir einen leckeren schnellen Snack.",
            recommendation: "Nachos mit Käsesauce"
        },
        {
            text: "One Pot Wonder: Wenn man mal wieder keine Lust auf Abwasch hat.",
            recommendation: "Chili sin Carne"
        },
        {
            text: "Tiktok Trend: Ist es den Hype wert?",
            recommendation: "Türkische Pasta"
        },
        {
            text: "5 Zutaten Challenge: Koche ein Gericht mit nur 5 Hauptzutaten.",
            recommendation: "Tomatensuppe"
        },
        {
            text: "Meal Prep Marathon: Koche ein Gericht, das für mindestens 3 Tage hält.",
            recommendation: "Lasagne"
        },
        {
            text: "Regional Delight: Zuhause schmeckts immer noch am besten.",
            recommendation: "Schwäbische Spätzle"
        },
        {
            text: "30-Minuten-Wunder: Koche ein Gericht in maximal 30 Minuten.",
            recommendation: "Stir-Fry mit Gemüse und Tofu"
        },
        {
            text: "Zero Waste Dinner: Bei uns wird alles verwendet.",
            recommendation: "Brotknödel aus altem Brot"
        },
        {
            text: "Kulinarische Komplizen: Koche mit deinen Freunden zusammen.",
            recommendation: "Tapas-Platte"
        },
        {
            text: "Feierabend-Knaller: Airfryer Abenteuer.",
            recommendation: "Chicken Wings"
        }
    ];
function openMealPlanForRecipe(recipeName) {
    const mealPlan = document.getElementById('meal-plan');
    mealPlan.classList.remove('hidden');
    mealPlan.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // Set category to "Alle Rezepte" and filter recipes
    const categoryDropdown = document.getElementById('recipe-category');
    categoryDropdown.value = "Alle Rezepte";
    filterRecipesByCategory("Alle Rezepte");

    // Wait for the recipe dropdown to populate
    setTimeout(() => {
        const recipeDropdown = document.getElementById('recipe-name');
        const recipeOption = Array.from(recipeDropdown.options).find(option => option.value === recipeName);

        if (recipeOption) {
            recipeDropdown.value = recipeName;
            displayIngredients(); // Update ingredients for the selected recipe
        } else {
            console.error(`Das Rezept "${recipeName}" wurde nicht gefunden.`);
            alert(`Das Rezept "${recipeName}" ist derzeit nicht verfügbar.`);
        }
    }, 100); // Delay to ensure the dropdown is updated
}

function showChallengePopup() {
    const randomIndex = Math.floor(Math.random() * challenges.length);
    const selectedChallenge = challenges[randomIndex];

    const challengePopup = document.getElementById('challenge-popup');
    const challengeTextElement = document.getElementById('challenge-text');


    challengeTextElement.innerHTML = `
        ${selectedChallenge.text} Unsere Empfehlung: 
        <a href="#" id="recommendation-link"
           onclick="openMealPlanForRecipe('${selectedChallenge.recommendation}'); ">
           ${selectedChallenge.recommendation}
        </a>.
    `;

    // Pop-up anzeigen
    challengePopup.style.display = 'block';
}


/**
 * Closes the challenge popup by hiding it.
 */
function closeChallengePopup() {
    const challengePopup = document.getElementById('challenge-popup'); // Get the popup element
    challengePopup.style.display = 'none'; // Hide the popup
}

// Variables to track the dragging state of the popup
let isDragging = false; // Indicates whether the popup is being dragged
let offsetX = 0; // X-offset of the mouse relative to the popup
let offsetY = 0; // Y-offset of the mouse relative to the popup

const challengePopup = document.getElementById('challenge-popup'); // Get the popup element

/**
 * Starts the dragging process for the challenge popup.
 */
challengePopup.addEventListener('mousedown', (e) => {
    isDragging = true; // Set dragging state to true
    offsetX = e.clientX - challengePopup.offsetLeft; // Calculate X-offset
    offsetY = e.clientY - challengePopup.offsetTop; // Calculate Y-offset
    challengePopup.style.cursor = 'grabbing'; // Change cursor to indicate dragging
});

/**
 * Updates the position of the challenge popup while dragging.
 */
document.addEventListener('mousemove', (e) => {
    if (isDragging) {
        // Update the position of the popup
        challengePopup.style.left = `${e.clientX - offsetX}px`;
        challengePopup.style.top = `${e.clientY - offsetY}px`;
    }
});

/**
 * Stops the dragging process for the challenge popup.
 */
document.addEventListener('mouseup', () => {
    isDragging = false; // Set dragging state to false
    challengePopup.style.cursor = 'move'; // Restore cursor to default move icon
});


/**
 * Opens the "How To Use Website" popup. This popup can only be opened
 * through this function, ensuring it is not displayed accidentally.
 */
function openHowToUsePopup() {
    const howToUsePopup = document.getElementById("how-to-use-popup");
    howToUsePopup.style.display = "flex";
}

/**
 * Closes the "How To Use Website" popup.
 */
function closeHowToUsePopup() {
    const howToUsePopup = document.getElementById("how-to-use-popup");
    howToUsePopup.style.display = "none";
}


/**
 * Handles recipe search functionality.
 * Filters recipes by the user's input, displays matching results in a dropdown,
 * and allows selection to populate fields and display recipe details.
 */
/**
 * Handles recipe search functionality.
 * Filters recipes by the user's input, displays matching results in a dropdown,
 * and allows selection to populate fields and display recipe details.
 */
document.getElementById('search-recipe').addEventListener('input', function (event) {
    const searchQuery = event.target.value.toLowerCase().trim();
    const resultsList = document.getElementById('search-results');

    // Clear previous results
    resultsList.innerHTML = '';

    // Hide results if query is empty
    if (searchQuery === '') {
        resultsList.style.display = 'none';
        return;
    }

    // Filter recipes
    const matchingRecipes = recipes.filter(recipe => {
        const matchesName = recipe.name.toLowerCase().startsWith(searchQuery);
        const matchesDifficulty = ['leicht', 'normal', 'schwer'].includes(searchQuery) &&
            recipe.difficulty.toLowerCase() === searchQuery;
        const matchesPreparationTime = recipe.preparationTime.toLowerCase().includes(searchQuery);

        // Return true if any of the conditions match
        return matchesName || matchesDifficulty || matchesPreparationTime;
    });

    // Display results
    if (matchingRecipes.length > 0) {
        resultsList.style.display = 'block';

        matchingRecipes.forEach(recipe => {
            const listItem = document.createElement('li');
            listItem.textContent = `${recipe.name} (Schwierigkeit: ${recipe.difficulty}, Zeit: ${recipe.preparationTime})`;

            // Populate fields on click
            listItem.addEventListener('click', function () {
                document.getElementById('search-recipe').value = recipe.name;
                resultsList.style.display = 'none';

                const recipeDropdown = document.getElementById('recipe-name');
                recipeDropdown.value = recipe.name;
                displayIngredients();
            });

            resultsList.appendChild(listItem);
        });
    } else {
        resultsList.style.display = 'none';
    }
});

/**
 * Displays an informational popup with instructions for correct ingredient input
 */
function showInfo() {
    // Informational text for the popup
    const infoText = `
    <h3>Wichtige Hinweise für Zutaten:</h3>
    <p>Zur richtigen Zusammenrechnung der Zutaten sollte folgendes beachtet werden:</p>
    <ol>
        <li><strong>Feste Zutaten in g:</strong><br>
        - z. B.: Mehl, Zucker, Butter, Back-/Kakaopulver, Gemüse (außer bei Zitrone und Avocado, hier die Anzahl angeben), Pasta, frische Kräuter (außer Rosmarin als Zweig), Obst, Tomatenmark, aber auch Joghurt.</li>
        <li><strong>Flüssige Zutaten in ml:</strong><br>
        - z. B.: Milch, Öl, Ketchup, Gemüsebrühe etc.</li>
        <li><strong>Spezialfälle:</strong><br>
        - "Zwiebeln" bitte als Anzahl angeben.<br>
        - Knoblauch folgendermaßen angeben: z. B. "2 Knoblauchzehe(n) und Ei(er) bitte genauso!".</li>
    </ol>
    <p><strong>Zusatzinfo:</strong> Bilder bitte als <code>.jpeg</code>-Datei hochladen.</p>
    `;

    // Create a popup container
    const infoPopup = document.createElement('div');
    infoPopup.style.position = 'fixed';
    infoPopup.style.top = '50%';
    infoPopup.style.left = '50%';
    infoPopup.style.transform = 'translate(-50%, -50%)';
    infoPopup.style.backgroundColor = '#fff';
    infoPopup.style.padding = '20px';
    infoPopup.style.borderRadius = '10px';
    infoPopup.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
    infoPopup.style.zIndex = '1000';
    infoPopup.style.maxWidth = '400px';
    infoPopup.style.overflowY = 'auto';

    // Add content and close button to the popup
    infoPopup.innerHTML = `
        ${infoText}
        <button onclick="this.parentElement.remove()" style="
            margin-top: 10px; 
            padding: 5px 10px; 
            background-color: #f44336; 
            color: white; 
            border: none; 
            cursor: pointer; 
            border-radius: 4px;">
            Schließen
        </button>
    `;
    // Append the popup to the document body
    document.body.appendChild(infoPopup);
}


document.getElementById("meal-type").addEventListener("change", updateTimeOptions);
updateTimeOptions();
window.onload = () => {
    loadRecipes();
    showChallengePopup();
};

# SnackStack Grocery Planner


SnackStack is a web application designed to streamline your weekly meal planning and grocery shopping. 
With its user-friendly interface and powerful features, SnackStack makes it easy to organize your meals, 
create a grocery list, and track your cooking statistics—all in one place.

Start planning your meals and groceries with ease using SnackStack! 🛒🍳

## Accessibility

The application is intended to run locally on your machine.

### How to access the application

1. **Start the backend (API) on localhost**
    - The Node.js server runs on: `http://localhost:8000`
    - The API base URL used by the frontend is: `http://localhost:8000/api`

2. **Open the frontend**
    - Open `frontend/index.html` directly in your browser  
      (e.g. via double-click or using the „Live Server“ extension in VS Code).

Once the backend is running and `index.html` is opened in the browser, the application will load all recipes from  
`http://localhost:8000/api/recipes` and you can use SnackStack fully locally.

---

## Backend Setup & Commands (with MongoDB via Docker)

```powershell
cd backend
```

### 1️⃣ Start MongoDB with Docker

**Only the very first time (to create the container):**

```powershell
docker run --name mongodb -p 27017:27017 -d mongo
```

**On subsequent runs (e.g. after a reboot):**
```powershell
docker start mongodb
```

### 2️⃣ Import initial recipes (first run only)

When you start the project for the very first time,
you need to import the initial recipe data into the database:

```powershell
node migrate.js
```

### 3️⃣ Start the backend server

In the same backend directory:
```powershell
node index.js
```

## Using the Application

SnackStack provides the following features:

### 1) Weekly Meal Planner
   - The homepage displays a weekly calendar 
     where you can organize your meals for each day.
   - Click on a day to access the meal planner, select 
     a time, meal type, category, and recipe.
   - Adjust portions and add recipes to your calendar with
     the "Recipe hinzufügen" button.

### 2) Grocery List
   - Scroll down on the homepage to access the grocery list.
   - Add items manually or import ingredients from selected 
     recipes in the meal planner.

### 3) Cooking Statistics
   - After planning your meals for the week, click the Koch-Button
     to view cooking statistics.
   - A bar chart displays the number of recipes by various 
     criteria (e.g., vegetarian, vegan).

### 4) Flexible Access
- **Backend + database** run locally on `http://localhost:8000` (Node.js + MongoDB).
- The frontend can be opened in any browser by loading `frontend/index.html`.


## Key Features and Technologies

### Critical Features:
      All essential features are fully implemented, including weekly 
      planning, grocery list management, and statistical analysis.

---

### Technologies Used

- **Backend:** Node.js, MongoDB, Docker
- **Frontend:** HTML, CSS, JavaScript

---

### Additional Features:

SnackStack goes beyond basic meal planning with the following unique features:

- **About Us & Usage Guide**:  
  Clicking on the SnackStack logo provides information about the team behind the website.
  At the bottom of the page, users can access a button that opens a pop-up with a step-by-step 
  guide on how to use the application effectively.

- **Random Challenges & Recipe Recommendations**:  
  Upon opening the application, a pop-up appears with a random challenge and recommended recipes.
  This pop-up is draggable, allowing users to reposition it anywhere on the screen for convenience.

- **Favorite Recipes**:  
  Recipes can be marked as favorites by clicking the heart button. Clicking the heart button on the
  navigation menu lists all favorited recipes. Selecting a recipe from this list opens the weekly 
  calendar with the chosen recipe pre-selected.

- **Ingredient Management with "Fridge" Feature**:  
  The fridge button allows users to save ingredients they already have at home. Recipes with matching
  ingredients are prioritized in recommendations. Additionally, ingredients stored in the fridge are 
  excluded from the grocery list when adding recipes to avoid unnecessary duplication.
  This pop-up is also draggable.

- **Recipe Details**:  
  Each recipe includes detailed information such as preparation time and difficulty level, helping
  users choose recipes that match their time and skill level.

- **Search Functionality**:  
  Recipes can be searched directly using the search bar, allowing users to find recipes quickly 
  without browsing through categories.

- **Category-Based Recommendations**:  
  Adding the same category of recipes three times to the weekly planner triggers a pop-up with 
  another recipe recommendation from that category, encouraging variety and exploration.

- **Custom Recipe Creation**:  
  Users can create their own recipes directly in the weekly meal planner, providing a personalized 
  touch to their meal planning.

- **Calendar Export**:  
  After finalizing the weekly meal plan, users can export it as an `.ics` file. This file can then be
  imported into calendar applications like Google Calendar or Outlook, ensuring meal planning 
  integrates seamlessly with daily schedules.

## Dependencies

This project relies on the following tools:

- **Node.js** (for the backend)
- **Docker** (for running MongoDB locally)
- **Web Browser** (to access and interact with the application)


// Import required modules
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config(); // To use environment variables
const router = express.Router();

const app = express();
const PORT = 8000;

app.use('/images', express.static('images'))
// Connect to the MongoDB database using the provided URI or localhost
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/recipeApp', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

const db = mongoose.connection;
// Event listener for MongoDB connection errors.
db.on('error', console.error.bind(console, 'Connection error:'));
// Event listener for successful MongoDB connection.
db.once('open', () => {
    console.log('Connected to MongoDB');
});

/**
 * Recipe Schema for MongoDB
 * @typedef {Object} Recipe
 * @property {string} name - The name of the recipe
 * @property {Array<string>} categories - List of categories the recipe belongs to
 * @property {Array<string>} ingredients - List of ingredients for the recipe
 */
const recipeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    categories: [String],
    preparationTime: { type: String, required: true }, // Dauer hinzufügen
    difficulty: { type: String, required: true },     // Schwierigkeitsgrad hinzufügen
    ingredients: [String],
    preparationSteps: [String], // <-- Vorbereitungsschritte
    nutrients: { // <-- Nährwerte
        calories: { type: Number },
        proteins: { type: Number },
        carbs: { type: Number },
        fats: { type: Number }
    },
    image: { type: String,}
});


// Mongoose Model for the Recipe Schema.
const Recipe = mongoose.model('Recipe', recipeSchema);

// Middleware for parsing JSON data
app.use(bodyParser.json());
// Middleware for parsing URL-encoded data
app.use(bodyParser.urlencoded({ extended: true }));
// Middleware to allow cross-origin resource sharing
app.use(cors());

// Serve static files from the frontend folder
app.use(express.static(path.join(__dirname, '../frontend')));


/**
 * Route to fetch all recipes from the database
 *
 * @returns {Array<Recipe>} List of recipes
 */
app.get('/api/recipes', async (req, res) => {
    try {
        const recipes = await Recipe.find();
        res.json(recipes);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


/**
 * Route to add a new recipe to the database
 *
 * @param {string} req.body.name - Name of the recipe
 * @param {Array<string>} req.body.categories - Categories for the recipe
 * @param {Array<string>} req.body.ingredients - Ingredients for the recipe
 * @returns {Recipe} The newly created recipe
 */
app.post('/api/recipes', async (req, res) => {
    try {
        const { name, categories, preparationTime, difficulty, ingredients, image } = req.body;

        // Validierung der Felder
        if (!name || !categories || !preparationTime || !difficulty || !ingredients || !image) {
            console.error('Fehlende Felder in der Anfrage:', req.body);
            return res.status(400).json({ error: 'Alle Felder müssen ausgefüllt werden.' });
        }

        // Bildvalidierung
        if (!image.startsWith('data:image/jpeg;base64,')) {
            console.error('Ungültiges Bildformat:', image.substring(0, 30)); // Logge nur den Anfang des Base64-Strings
            return res.status(400).json({ error: 'Nur JPEG-Bilder sind erlaubt.' });
        }

        // Rezept speichern
        const newRecipe = new Recipe({
            name,
            categories,
            preparationTime,
            difficulty,
            ingredients,
            preparationSteps, // <-- Hinzugefügt
            nutrients,
            image // Base64-kodiertes Bild
        });

        await newRecipe.save();
        console.log('Rezept erfolgreich gespeichert:', newRecipe);
        res.status(201).json({ message: 'Rezept erfolgreich gespeichert.', recipe: newRecipe });
    } catch (error) {
        console.error('Fehler beim Speichern des Rezepts:', error.message);
        res.status(500).json({ error: 'Interner Serverfehler beim Speichern des Rezepts.' });
    }
});

/**
 * Route to update a recipe by ID
 *
 * @param {string} req.params.id - ID of the recipe to update
 * @param {string} req.body.name - Updated name of the recipe
 * @param {Array<string>} req.body.categories - Updated categories
 * @param {Array<string>} req.body.ingredients - Updated ingredients
 * @returns {Recipe} The updated recipe
 */
app.put('/api/recipes/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { name, categories, preparationTime, difficulty, ingredients, image } = req.body;
        const updatedRecipe = await Recipe.findByIdAndUpdate(
            id,
            { name, categories, preparationTime, difficulty, ingredients, image },
            { new: true }
        );
        res.json(updatedRecipe);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/**
 * Route to delete a recipe by ID
 *
 * @param {string} req.params.id - ID of the recipe to delete
 * @returns {Object} Success message after deletion
 */
app.delete('/api/recipes/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await Recipe.findByIdAndDelete(id);
        res.json({ message: 'Recipe deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Fallback route to serve the index.html file
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});


// Start the server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on http://0.0.0.0:${PORT}`);
});
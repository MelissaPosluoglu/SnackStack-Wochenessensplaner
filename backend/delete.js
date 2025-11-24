// Import the Mongoose module for database interaction
const mongoose = require('mongoose');

// Establishes a connection to the MongoDB database at the specified URI
mongoose.connect('mongodb://localhost:27017/recipeApp', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

//  Get the default MongoDB connection instance
const db = mongoose.connection;

// Event listener for successful database connection
db.on('open', async () => {
    console.log('Connected to database.');
    try {
        // Deletes the entire database
        await mongoose.connection.dropDatabase();
        console.log('Database deleted successfully.');
    } catch (err) {
        // Handles errors that occur during the database deletion process
        console.error('Error deleting database:', err);
    } finally {
        // Closes the database connection
        mongoose.connection.close();
    }
});

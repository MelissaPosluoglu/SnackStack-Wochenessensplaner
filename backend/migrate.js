// Import the Mongoose module for database interaction
const mongoose = require('mongoose');

// Establishes a connection to the MongoDB database at the specified URI
mongoose.connect('mongodb://localhost:27017/recipeApp', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

// Get the default connection instance
const db = mongoose.connection;

// Event listener for successful database connection
db.on('open', async () => {
    console.log('Connected to MongoDB for migration.');

    // Define the schema for recipes in the database
    const recipeSchema = new mongoose.Schema({
        name: { type: String, required: true },
        categories: [String],
        preparationTime: { type: String, required: true },
        difficulty: { type: String, required: true },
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


    //  Mongoose model for the Recipe schema
    const Recipe = mongoose.model('Recipe', recipeSchema);

    // Predefined list of recipes to migrate to the database
    const existingRecipes = [
        {
            name: "Spaghetti Bolognese",
            categories: ["Alle Rezepte"],
            preparationTime: "20 Min.",
            difficulty: "normal",
            ingredients: [
                "1 Zwiebeln",
                "1 Knoblauchzehe(n)",
                "150 g Möhren",
                "500 g Hackfleisch",
                "0.5 TL Salz",
                "0.5 TL Pfeffer",
                "200 ml Gemüsebrühe",
                "70 g Tomatenmark",
                "1 TL Oregano",
                "400 g Tomaten",
                "30 ml Ketchup",
                "500 g Spaghetti"
            ],
            preparationSteps: [
                "Zwiebeln und Knoblauch fein hacken. Möhren schälen und in kleine Würfel schneiden.",
                "In einer großen Pfanne etwas Öl erhitzen und das Hackfleisch darin anbraten, bis es krümelig und braun ist.",
                "Zwiebeln, Knoblauch und Möhren hinzufügen und für 5 Minuten mitbraten.",
                "Salz, Pfeffer, Oregano und Tomatenmark hinzufügen und gut vermischen.",
                "Gemüsebrühe und Tomaten hinzufügen und alles für 15 Minuten köcheln lassen.",
                "Ketchup unterrühren und die Sauce nochmals abschmecken.",
                "In der Zwischenzeit die Spaghetti in kochendem Salzwasser al dente kochen.",
                "Die Spaghetti abgießen und mit der Bolognese-Sauce servieren."
            ],
            nutrients: {
                calories: 450,
                proteins: 25,
                carbs: 50,
                fats: 15
            },
            image:"http://193.196.53.31:8000/images/SpaghettiBolognese.jpeg"
        },
        {
            name: "Tomatensuppe",
            categories: ["Alle Rezepte", "Vegan", "Vegetarisch"],
            preparationTime: "20 Min.",
            difficulty: "normal",
            ingredients: [
                "1000 g Tomaten",
                "2 Zwiebeln",
                "3 Knoblauchzehe(n)",
                "750 ml Gemüsebrühe",
                "0.5 TL Salz",
                "0.5 TL Pfeffer",
                "0.5 TL Kräutersalz",
                "0.5 TL Thymian",
                "45 g Tomatenmark",
                "10 g Petersilie"
            ],
            preparationSteps: [
                "Tomaten waschen und in grobe Stücke schneiden.",
                "Zwiebeln und Knoblauch schälen und fein hacken.",
                "In einem großen Topf etwas Öl erhitzen und die Zwiebeln und den Knoblauch darin glasig dünsten.",
                "Tomaten, Gemüsebrühe, Salz, Pfeffer, Kräutersalz, Thymian und Tomatenmark hinzufügen.",
                "Alles zum Kochen bringen und für 15 Minuten köcheln lassen.",
                "Die Suppe mit einem Pürierstab glatt pürieren.",
                "Mit frischer Petersilie garnieren und heiß servieren."
            ],
            nutrients: {
                calories: 120,
                proteins: 3,
                carbs: 15,
                fats: 5
            },
            image:"http://193.196.53.31:8000/images/Tomatensuppe.jpeg"
        },
        {
            name: "Kartoffelpüree",
            categories: ["Alle Rezepte", "Vegetarisch"],
            preparationTime: "35 Min.",
            difficulty: "leicht",
            ingredients: [
                "1000 g Kartoffeln",
                "120 g Butter",
                "120 ml Milch",
                "0.5 TL Salz",
                "0.5 TL Pfeffer",
                "1 Zweig Rosmarin"
            ],
            preparationSteps: [
                "Kartoffeln schälen und in grobe Stücke schneiden.",
                "Die Kartoffeln in einem Topf mit Salzwasser zum Kochen bringen und für 20 Minuten kochen, bis sie weich sind.",
                "Die Kartoffeln abgießen und in eine Schüssel geben.",
                "Butter und Milch in einem kleinen Topf erhitzen, bis die Butter geschmolzen ist.",
                "Die heiße Butter-Milch-Mischung zu den Kartoffeln geben.",
                "Mit einem Kartoffelstampfer oder einer Küchenmaschine alles zu einem cremigen Püree verarbeiten.",
                "Mit Salz, Pfeffer und frischem Rosmarin abschmecken und servieren."
            ],
            nutrients: {
                calories: 250,
                proteins: 5,
                carbs: 35,
                fats: 10
            },
            image:"http://193.196.53.31:8000/images/Kartoffelpüree.jpeg"
        },
        {
            name: "Schokoladen Muffins",
            categories: ["Alle Rezepte", "Vegetarisch", "Dessert"],
            preparationTime: "15 Min.",
            difficulty: "leicht",
            ingredients: [
                "250 g Mehl",
                "150 g Zucker",
                "30 g Kakaopulver",
                "10 g Backpulver",
                "0.5 Tl Natron",
                "150 g Schokotropfen",
                "250 ml Milch",
                "90 ml Öl",
                "1 Ei(er)"
            ],
            preparationSteps: [
                "Den Backofen auf 180°C vorheizen und ein Muffinblech mit Papierförmchen vorbereiten.",
                "In einer großen Schüssel Mehl, Zucker, Kakaopulver, Backpulver und Natron vermischen.",
                "In einer separaten Schüssel Milch, Öl und das Ei verquirlen.",
                "Die flüssigen Zutaten zu den trockenen Zutaten geben und alles zu einem glatten Teig verrühren.",
                "Die Schokotropfen unterheben.",
                "Den Teig gleichmäßig auf die Muffinförmchen verteilen.",
                "Die Muffins für 20-25 Minuten backen, bis sie aufgegangen sind und ein Zahnstocher sauber herauskommt.",
                "Abkühlen lassen und servieren."
            ],
            nutrients: {
                calories: 200,
                proteins: 4,
                carbs: 30,
                fats: 8
            },
            image:"http://193.196.53.31:8000/images/SchokoladenMuffins.jpeg"
        },
        {
            name: "Guacamole",
            categories: ["Alle Rezepte", "Vegetarisch"],
            preparationTime: "10 Min.",
            difficulty: "leicht",
            ingredients: [
                "2 Avocados",
                "50 g Tomaten",
                "1 Zitrone",
                "2 Knoblauchzehe(n)",
                "30 g Joghurt",
                "0.5 TL Salz",
                "0.5 TL Pfeffer",
            ],
            preparationSteps: [
                "Avocados halbieren, den Kern entfernen und das Fruchtfleisch mit einem Löffel herauslösen.",
                "Das Avocado-Fruchtfleisch in eine Schüssel geben und mit einer Gabel zerdrücken.",
                "Tomaten waschen, entkernen und in kleine Würfel schneiden.",
                "Knoblauch schälen und fein hacken.",
                "Zitrone auspressen und den Saft zu der Avocado geben.",
                "Tomaten, Knoblauch, Joghurt, Salz und Pfeffer hinzufügen.",
                "Alles gut vermischen und abschmecken.",
                "Die Guacamole mit frischem Brot oder Tortilla-Chips servieren."
            ],
            nutrients: {
                calories: 150,
                proteins: 2,
                carbs: 8,
                fats: 12
            },
            image:"http://193.196.53.31:8000/images/Guacamole.jpeg"
        },
        {
            name: "Semmelknödel",
            categories: ["Alle Rezepte", "Vegetarisch"],
            preparationTime: "20 Min.",
            difficulty: "normal",
            ingredients: [
                "6 Brötchen",
                "10 g Petersilie",
                "10 g Butter",
                "1 Zwiebeln",
                "250 ml Milch",
                "3 Ei(er)",
                "0.5 TL Salz",
                "0.5 TL Pfeffer",
            ],
            preparationSteps: [
                "Brötchen in kleine Würfel schneiden und in eine große Schüssel geben.",
                "Milch erhitzen und über die Brötchenwürfel gießen. 10 Minuten einweichen lassen.",
                "Zwiebeln schälen und fein hacken.",
                "Butter in einer Pfanne erhitzen und die Zwiebeln darin glasig dünsten.",
                "Petersilie waschen, hacken und zu den Brötchen geben.",
                "Die gedünsteten Zwiebeln, Eier, Salz und Pfeffer zu den Brötchen geben und alles gut vermischen.",
                "Aus der Masse gleichmäßige Knödel formen.",
                "In einem großen Topf Salzwasser zum Kochen bringen und die Knödel darin für 15-20 Minuten köcheln lassen.",
                "Die Knödel mit einer Schaumkelle herausheben und servieren."
            ],
            nutrients: {
                calories: 250,
                proteins: 8,
                carbs: 35,
                fats: 10
            },
            image:"http://193.196.53.31:8000/images/SemmelKnödel.jpeg"
        },
        {
            name: "Gemüsereste-Pfanne",
            categories: ["Alle Rezepte", "Vegetarisch"],
            preparationTime: "30 Min.",
            difficulty: "leicht",
            ingredients: [
                "150 g Paprikas",
                "150 g Tomaten",
                "90 g Zucchini",
                "500 g Champignons",
                "250 ml Sahne",
                "2 Zwiebeln",
                "1 TL Paprikapulver",
                "0.5 TL Salz",
                "0.5 TL Pfeffer",
                "3 Knoblauchzehe(n)"
            ],
            preparationSteps: [
                "Paprikas, Tomaten und Zucchini waschen und in mundgerechte Stücke schneiden.",
                "Champignons putzen und halbieren oder vierteln.",
                "Zwiebeln und Knoblauch schälen und fein hacken.",
                "In einer großen Pfanne etwas Öl erhitzen und die Zwiebeln und den Knoblauch darin glasig dünsten.",
                "Paprikas, Zucchini und Champignons hinzufügen und für 10 Minuten anbraten.",
                "Tomaten und Sahne hinzufügen und alles gut vermischen.",
                "Mit Paprikapulver, Salz und Pfeffer abschmecken.",
                "Die Pfanne für weitere 5-10 Minuten köcheln lassen, bis das Gemüse weich ist.",
                "Heiß servieren, zum Beispiel mit Reis oder Nudeln."
            ],
            nutrients: {
                calories: 180,
                proteins: 6,
                carbs: 15,
                fats: 10
            },
            image:"http://193.196.53.31:8000/images/GemüseRestePfanne.jpeg"
        },
        {
            name: "Bruschetta",
            categories: ["Alle Rezepte", "Vegan", "Vegetarisch"],
            preparationTime: "35 Min.",
            difficulty: "leicht",
            ingredients: [
                "1000 g Tomaten",
                "3 Zwiebeln",
                "4 Knoblauchzehe(n)",
                "0.5 TL Salz",
                "0.5 TL Pfeffer",
                "1 Ciabatta",
                "10 g Basilikum",
                "100 g Mozzarella"
            ],
            preparationSteps: [
                "Tomaten waschen, den Strunk entfernen und in kleine Würfel schneiden.",
                "Zwiebeln und Knoblauch schälen und fein hacken.",
                "Tomaten, Zwiebeln, Knoblauch, Salz, Pfeffer und gehacktes Basilikum in einer Schüssel vermischen.",
                "Ciabatta in Scheiben schneiden und im Ofen bei 200°C für 5-7 Minuten rösten, bis sie goldbraun sind.",
                "Die gerösteten Ciabatta-Scheiben mit der Tomatenmischung belegen.",
                "Optional: Mozzarella in kleine Stücke schneiden und auf die Tomatenmischung geben.",
                "Bruschetta sofort servieren, solange das Brot noch knusprig ist."
            ],
            nutrients: {
                calories: 250,
                proteins: 8,
                carbs: 30,
                fats: 8
            },
            image:"http://193.196.53.31:8000/images/Bruschetta.jpeg"
        },
        {
            name: "Burger",
            categories: ["Alle Rezepte", "Vegan", "Vegetarisch"],
            preparationTime: "45 Min.",
            difficulty: "leicht",
            ingredients: [
                "1 Zwiebeln",
                "600 g Hackfleisch",
                "0.5 TL Salz",
                "0.5 TL Pfeffer",
                "30 ml Öl",
                "4 scheiben Käse",
                "90 g Eisbergsalat",
                "70 g Tomaten",
                "20 ml Tomatenketchup",
                "4 Burgerbrötchen"
            ],
            preparationSteps: [
                "Zwiebel schälen, fein hacken und mit dem Hackfleisch mischen.",
                "Mit Salz und Pfeffer würzen und zu Patties formen.",
                "Öl in einer Pfanne erhitzen und die Patties von beiden Seiten anbraten.",
                "Burgerbrötchen halbieren und kurz im Ofen aufwärmen.",
                "Die unteren Hälften der Brötchen mit Ketchup bestreichen.",
                "Jeweils ein Patty, eine Scheibe Käse, Tomatenscheiben und Eisbergsalat darauflegen.",
                "Die obere Brötchenhälfte darauflegen und servieren."
            ],
            nutrients: {
                calories: 350,
                proteins: 18,
                carbs: 25,
                fats: 20
            },
            image:"http://193.196.53.31:8000/images/Burger.jpeg"
        },

        {
            name: "Möhren-Kürbissuppe",
            categories: ["Alle Rezepte", "Vegetarisch"],
            preparationTime: "30 Min.",
            difficulty: "leicht",
            ingredients: [
                "1 Kürbis",
                "500 g Möhren",
                "1000 ml Gemüsebrühe",
                "2 Zwiebeln",
                "30 ml Öl",
                "0.5 TL Salz",
                "0.5 TL Pfeffer",
                "200 g Schmand"
            ],
            preparationSteps: [
                "Kürbis und Möhren schälen und in kleine Stücke schneiden.",
                "Zwiebeln fein hacken und in einem Topf mit Öl anbraten.",
                "Kürbis- und Möhrenstücke hinzufügen und kurz mit anbraten.",
                "Gemüsebrühe hinzufügen und aufkochen lassen.",
                "Die Suppe bei mittlerer Hitze köcheln lassen, bis das Gemüse weich ist.",
                "Mit einem Stabmixer pürieren und mit Salz und Pfeffer abschmecken.",
                "Mit einem Klecks Schmand servieren."
            ],
            nutrients: {
                calories: 180,
                proteins: 4,
                carbs: 18,
                fats: 7
            },
            image:"http://193.196.53.31:8000/images/MöhrenKürbisSuppe.jpeg"
        },

        {
            name: "Flammkuchen mit Räucherlachs",
            categories: ["Alle Rezepte"],
            preparationTime: "20 Min.",
            difficulty: "normal",
            ingredients: [
                "400 g Mehl",
                "1 Päckchen Trockenhefe",
                "60 ml Öl",
                "140 g Rucola",
                "400 g Cocktailtomaten",
                "400 g Frischkäse",
                "50 g Meerrettich",
                "2 Zitronen",
                "0.5 TL Salz",
                "0.5 TL Pfeffer",
                "400 g Räucherlachs"
            ],
            preparationSteps: [
                "Mehl mit Trockenhefe, Öl und einer Prise Salz zu einem Teig verkneten.",
                "Den Teig ausrollen und auf ein Backblech legen.",
                "Frischkäse mit Meerrettich verrühren und auf dem Teig verteilen.",
                "Cocktailtomaten halbieren und auf dem Flammkuchen verteilen.",
                "Im Ofen bei 200°C etwa 15 Minuten backen.",
                "Mit Räucherlachs, frischem Rucola und Zitronenscheiben garnieren.",
                "Sofort servieren."
            ],
            nutrients: {
                calories: 400,
                proteins: 20,
                carbs: 30,
                fats: 15
            },
            image:"http://193.196.53.31:8000/images/FlammkuchenMitRäucherlachs.jpeg"
        },

        {
            name: "Vegetarisches Kartoffelgulasch",
            categories: ["Alle Rezepte", "Vegan", "Vegetarisch"],
            preparationTime: "15 Min.",
            difficulty: "normal",
            ingredients: [
                "4 Zwiebeln",
                "2 Knoblauchzehe(n)",
                "1200 g Kartoffeln",
                "150 g Paprikas",
                "30 ml Öl",
                "60 g Tomatenmark",
                "1000 ml Gemüsebrühe",
                "0.5 TL Salz",
                "0.5 TL Pfeffer",
                "4 TL Paprikapulver",
                "10 g Petersilie"
            ],
            preparationSteps: [
                "Zwiebeln und Knoblauch schälen und fein hacken.",
                "Kartoffeln schälen und in Würfel schneiden, Paprikas klein schneiden.",
                "Öl in einem großen Topf erhitzen und die Zwiebeln sowie Knoblauch anbraten.",
                "Tomatenmark hinzufügen und kurz mitrösten.",
                "Kartoffeln, Paprikas und Gemüsebrühe hinzufügen, mit Salz, Pfeffer und Paprikapulver würzen.",
                "Bei mittlerer Hitze etwa 20 Minuten köcheln lassen, bis die Kartoffeln weich sind.",
                "Mit gehackter Petersilie garnieren und servieren."
            ],
            nutrients: {
                calories: 250,
                proteins: 5,
                carbs: 50,
                fats: 5
            },
            image:"http://193.196.53.31:8000/images/VegetarischerKartoffelgulasch.jpeg"
        },

        {
            name: "Kokos-Linsen-Eintopf",
            categories: ["Alle Rezepte", "Vegan", "Vegetarisch"],
            preparationTime: "20 Min.",
            difficulty: "normal",
            ingredients: [
                "200 g Möhren",
                "2 Knoblauchzehe(n)",
                "20 g Ingwer",
                "0.5 TL Chilipulver",
                "30 ml Öl",
                "1000 ml Gemüsebrühe",
                "1.5 TL Currypulver",
                "250 g Berglinsen",
                "10 g Koriander",
                "200 g Cherrytomaten",
                "1 Limette",
                "400 ml Kokosmilch",
                "0.5 TL Salz",
                "0.5 TL Pfeffer",
            ],
            preparationSteps: [
                "Möhren schälen und würfeln, Knoblauch und Ingwer fein hacken.",
                "Öl in einem großen Topf erhitzen und Möhren, Knoblauch und Ingwer anbraten.",
                "Currypulver und Chilipulver hinzufügen und kurz mitrösten.",
                "Berglinsen und Gemüsebrühe hinzufügen, 15 Minuten köcheln lassen.",
                "Cherrytomaten halbieren und mit Kokosmilch in den Eintopf geben.",
                "Mit Salz, Pfeffer und Limettensaft abschmecken.",
                "Mit frischem Koriander garnieren und servieren."
            ],
            nutrients: {
                calories: 300,
                proteins: 10,
                carbs: 40,
                fats: 10
            },
            image:"http://193.196.53.31:8000/images/KokosLinsenEintopf.jpeg"
        },

        {
            name: "Risotto mit Rosenkohl",
            categories: ["Alle Rezepte", "Vegan", "Vegetarisch"],
            preparationTime: "10 Min.",
            difficulty: "normal",
            ingredients: [
                "500 g Rosenkohl",
                "30 ml Öl",
                "0.5 TL Salz",
                "0.5 TL Pfeffer",
                "1 TL Paprikapulver",
                "1000 ml Gemüsebrühe",
                "1 Zwiebel",
                "300 g Risottoreis",
                "200 ml Weißwein",
                "1 Zitrone",
                "200 ml Sojacreme Cuisine"
            ],
            preparationSteps: [
                "Rosenkohl putzen, halbieren und mit Öl, Salz, Pfeffer und Paprikapulver marinieren.",
                "In einer Pfanne anbraten und beiseite stellen.",
                "Zwiebel fein hacken und in einem Topf mit Öl anschwitzen.",
                "Risottoreis hinzufügen und kurz mitrösten.",
                "Mit Weißwein ablöschen und Gemüsebrühe nach und nach unter Rühren dazugeben.",
                "Zitronenschale abreiben und mit Sojacreme zum Risotto geben.",
                "Rosenkohl unterheben und servieren."
            ],
            nutrients: {
                calories: 280,
                proteins: 7,
                carbs: 45,
                fats: 8
            },
            image:"http://193.196.53.31:8000/images/RisottoMitRosenkohl.jpeg"
        },

        {
            name: "Veganer Apfelkuchen",
            categories: ["Alle Rezepte", "Vegan", "Vegetarisch", "Dessert"],
            preparationTime: "30 Min.",
            difficulty: "normal",
            ingredients: [
                "120 g Rohrzucker",
                "150 g Apfelmus",
                "150 ml Sojamilch",
                "100 g gemahlene Mandeln",
                "300 g Mehl",
                "10 g Backpulver",
                "1 TL Zimt",
                "300 g Äpfel",
                "30 ml Öl"
            ],
            preparationSteps: [
                "Rohrzucker, Apfelmus, Sojamilch und Öl in einer Schüssel verrühren.",
                "Mehl, Backpulver, Mandeln und Zimt mischen und zu den flüssigen Zutaten geben.",
                "Äpfel schälen, in Stücke schneiden und unterheben.",
                "Teig in eine gefettete Backform geben und glatt streichen.",
                "Im vorgeheizten Ofen bei 180°C ca. 40 Minuten backen.",
                "Abkühlen lassen und nach Wunsch mit Puderzucker bestreuen."
            ],
            nutrients: {
                calories: 250,
                proteins: 5,
                carbs: 35,
                fats: 8
            },
            image:"http://193.196.53.31:8000/images/VeganerApfelkuchen.jpeg"
        },

        {
            name: "Türkische Cig Köfte",
            categories: ["Alle Rezepte", "Vegan", "Vegetarisch", "International"],
            preparationTime: "120 Min.",
            difficulty: "schwer",
            ingredients: [
                "500 g feiner Bulgur",
                "500 ml Wasser",
                "50 g Frühlingszwiebeln",
                "50 g Tomaten",
                "50 g Walnüsse",
                "15 g Minze",
                "10 g Petersilie",
                "500 g Eisbergsalat",
                "300 g Tomatenmark",
                "30 ml Öl",
                "1 TL Currypulver",
                "1 TL Paprikapulver",
                "0.5 TL Salz",
                "0.5 TL Pfeffer",
                "1 TL Chiliflocken",
                "1 TL Kreuzkümmel"
            ],
            preparationSteps: [
                "Bulgur mit heißem Wasser übergießen und 10 Minuten quellen lassen.",
                "Tomatenmark, Öl und Gewürze hinzufügen und gründlich kneten, bis eine glatte Masse entsteht.",
                "Frühlingszwiebeln, Tomaten, Walnüsse, Minze und Petersilie fein hacken und unter die Bulgurmasse mischen.",
                "Kleine, längliche Würstchen formen.",
                "Mit Eisbergsalat servieren und nach Wunsch mit Zitrone garnieren."
            ],
            nutrients: {
                calories: 250,
                proteins: 6,
                carbs: 40,
                fats: 10
            },
            image:"http://193.196.53.31:8000/images/CigKöfte.jpeg"
        },

        {
            name: "Pelmeni - russische Teigtaschen",
            categories: ["Alle Rezepte", "International"],
            preparationTime: "60 Min.",
            difficulty: "normal",
            ingredients: [
                "400 g Mehl",
                "2 Ei(er)",
                "0.5 TL Salz",
                "0.5 TL Pfeffer",
                "1 Zwiebeln",
                "300 g Hackfleisch",
                "15 g Dill",
                "50 g Schmand"
            ],
            preparationSteps: [
                "Mehl, Eier, Salz und Wasser zu einem glatten Teig verkneten, 30 Minuten ruhen lassen.",
                "Zwiebel fein hacken und mit Hackfleisch, Salz, Pfeffer und Dill mischen.",
                "Teig dünn ausrollen und Kreise ausstechen.",
                "Einen Teelöffel Füllung in die Mitte geben, Teigränder zusammendrücken.",
                "Pelmeni in siedendem Salzwasser 5-7 Minuten garen.",
                "Mit Schmand servieren."
            ],
            nutrients: {
                calories: 320,
                proteins: 15,
                carbs: 40,
                fats: 10
            },
            image:"http://193.196.53.31:8000/images/Pelmeni.jpeg"
        },

        {
            name: "Afghanische Bolani",
            categories: ["Alle Rezepte", "Vegetarisch", "International"],
            preparationTime: "60 Min.",
            difficulty: "leicht",
            ingredients: [
                "200 g Mehl",
                "88 ml Wasser",
                "1.5 TL Salz",
                "70 g Kartoffeln",
                "100 g Frühlingszwiebeln",
                "55 g Koriander",
                "0.5 TL Pfeffer",
                "150 g Joghurt",
                "1 Knoblauchzehe(n)",
                "0.5 TL getrockneter Dill",
                "0.25 TL getrockneter Koriander",
                "30 ml Öl"
            ],
            preparationSteps: [
                "Mehl, Wasser und Salz zu einem geschmeidigen Teig verkneten, 30 Minuten ruhen lassen.",
                "Kartoffeln kochen, schälen und zerdrücken.",
                "Frühlingszwiebeln, Koriander und Gewürze unter die Kartoffelmasse mischen.",
                "Teig in Portionen teilen, dünn ausrollen und mit der Füllung bestreichen.",
                "Zusammenklappen und in einer Pfanne mit Öl goldbraun braten.",
                "Mit Joghurt-Dip servieren."
            ],
            nutrients: {
                calories: 200,
                proteins: 5,
                carbs: 30,
                fats: 8
            },
            image:"http://193.196.53.31:8000/images/Bolani.jpeg"
        },

        {
            name: "Albanische Fli",
            categories: ["Alle Rezepte", "Vegetarisch", "International"],
            preparationTime: "180 Min.",
            difficulty: "schwer",
            ingredients: [
                "60 g Butter",
                "500 g Mehl",
                "0.5 TL Salz",
                "200 ml Sahne",
                "150 g Schmand",
                "100 g Joghurt",
            ],
            preparationSteps: [
                "Mehl, Salz und Wasser zu einem flüssigen Teig verrühren.",
                "Eine Pfanne mit Butter einfetten, eine dünne Schicht Teig hineingießen und goldbraun backen.",
                "Sahne, Schmand und Joghurt vermischen.",
                "Eine Schicht der Mischung auf den gebackenen Teig geben.",
                "Diesen Vorgang wiederholen, bis der Teig aufgebraucht ist.",
                "Die Fli im Ofen bei 180°C etwa 20 Minuten backen und warm servieren."
            ],
            nutrients: {
                calories: 350,
                proteins: 10,
                carbs: 50,
                fats: 12
            },
            image:"http://193.196.53.31:8000/images/Fli.jpeg"
        },

        {
            name: "Mamaliga - rumänischer Maisbrei",
            categories: ["Alle Rezepte", "Vegetarisch", "International"],
            preparationTime: "5 Min.",
            difficulty: "normal",
            ingredients: [
                "500 ml Wasser",
                "500 ml Milch",
                "50 g Butter",
                "0.5 TL Salz",
                "0.5 TL Pfeffer",
                "250 g Maisgrieß",
                "80 g Schafskäse"
            ],
            preparationSteps: [
                "Wasser und Milch in einem Topf zum Kochen bringen.",
                "Butter, Salz und Pfeffer hinzufügen.",
                "Den Maisgrieß langsam einrieseln lassen und dabei ständig rühren, um Klumpen zu vermeiden.",
                "Bei niedriger Hitze köcheln lassen, bis die Masse eindickt.",
                "Den Maisbrei in eine Schüssel füllen und mit geriebenem Schafskäse bestreuen.",
                "Warm servieren."
            ],
            nutrients: {
                calories: 280,
                proteins: 9,
                carbs: 35,
                fats: 10
            },
            image:"http://193.196.53.31:8000/images/Mamaliga.jpeg"
        },

        {
            name: "spanische Paella",
            categories: ["Alle Rezepte", "International"],
            preparationTime: "30 Min.",
            difficulty: "leicht",
            ingredients: [
                "1 Knoblauchzehe(n)",
                "1 Zwiebel",
                "30 ml Öl",
                "1 Prise Safran",
                "300 g Rundkornreis",
                "100 ml Weißwein",
                "1000 ml Gemüsebrühe",
                "1 Lorbeerblatt",
                "80 g rote Paprika",
                "80 g gelbe Paprika",
                "60 g Zucchini",
                "500 g Miesmuscheln",
                "100 g Erbsen",
                "0.5 TL Salz",
                "0.5 TL Pfeffer"
            ],
            preparationSteps: [
                "Zwiebel und Knoblauch fein hacken, Paprika und Zucchini würfeln.",
                "Öl in einer großen Pfanne erhitzen, Zwiebel und Knoblauch darin anbraten.",
                "Reis hinzufügen und mit Weißwein ablöschen.",
                "Gemüsebrühe, Safran, Lorbeerblatt und Gewürze hinzufügen. 10 Minuten köcheln lassen.",
                "Paprika, Zucchini, Erbsen und Miesmuscheln dazugeben, weitere 10 Minuten köcheln lassen.",
                "Heiß servieren."
            ],
            nutrients: {
                calories: 350,
                proteins: 20,
                carbs: 40,
                fats: 10
            },
            image:"http://193.196.53.31:8000/images/Paella.jpeg"
        },

        {
            name: "Tassenkuchen",
            categories: ["Alle Rezepte", "Vegetarisch", "Dessert"],
            preparationTime: "5 Min.",
            difficulty: "leicht",
            ingredients: [
                "8 EL Mehl",
                "8 EL Zucker",
                "4 EL Kakaopulver",
                "4 Ei(er)",
                "90 ml Milch",
                "90 ml Öl",
                "60 g Vollmilchschokolade"
            ],
            preparationSteps: [
                "Mehl, Zucker, Kakaopulver, Milch, Öl und Eier in einer großen Tasse verrühren.",
                "Schokolade in kleine Stücke brechen und unter den Teig mischen.",
                "Tasse in die Mikrowelle stellen und bei 800 Watt 2-3 Minuten backen.",
                "Kurz abkühlen lassen und genießen."
            ],
            nutrients: {
                calories: 450,
                proteins: 8,
                carbs: 60,
                fats: 20
            },
            image:"http://193.196.53.31:8000/images/Tassenkuchen.jpeg"
        },

        {
            name: "Käsekuchen mit Mandarinen",
            categories: ["Alle Rezepte", "Vegetarisch", "Dessert"],
            preparationTime: "30 Min.",
            difficulty: "normal",
            ingredients: [
                "170 g Mehl",
                "40 g Puderzucker",
                "130 g Butter",
                "3 Ei(er)",
                "500 g Quark",
                "200 g Schmand",
                "100 g Zucker",
                "1 Päckchen Vanillezucker",
                "1 Dose Mandarinen"
            ],
            preparationSteps: [
                "Mehl, Puderzucker und Butter zu einem Mürbeteig verkneten, in eine Springform geben und andrücken.",
                "Quark, Schmand, Zucker, Vanillezucker und Eier zu einer glatten Masse verrühren.",
                "Mandarinen abtropfen lassen und unter die Quarkmasse heben.",
                "Die Masse auf den Mürbeteig geben und bei 180°C ca. 50 Minuten backen.",
                "Abkühlen lassen und genießen."
            ],
            nutrients: {
                calories: 320,
                proteins: 12,
                carbs: 30,
                fats: 15
            },
            image:"http://193.196.53.31:8000/images/KäsekuchenMitMandarinen.jpeg"
        },

        {
            name: "Schichtdessert mit Weintrauben",
            categories: ["Alle Rezepte", "Vegetarisch", "Dessert"],
            preparationTime: "30 Min.",
            difficulty: "normal",
            ingredients: [
                "400 g Weintrauben",
                "150 g Schokokekse",
                "100 ml Sahne",
                "125 g Mascarpone",
                "125 g Quark",
                "40 g Zucker",
                "0.5 Vanilleschote"
            ],
            preparationSteps: [
                "Kekse zerbröseln und in Gläser geben.",
                "Sahne steif schlagen, Mascarpone, Quark, Zucker und Vanillemark unterheben.",
                "Abwechselnd mit den Weintrauben in die Gläser schichten.",
                "Für 1 Stunde kalt stellen und servieren."
            ],
            nutrients: {
                calories: 300,
                proteins: 5,
                carbs: 25,
                fats: 15
            },
            image:"http://193.196.53.31:8000/images/SchichtdessertMitWeintrauben.jpeg"
        },

        {
            name: "Pistazien Tiramisu",
            categories: ["Alle Rezepte", "Vegetarisch", "Dessert"],
            preparationTime: "30 Min.",
            difficulty: "leicht",
            ingredients: [
                "100 g Pistaziencreme",
                "250 g Mascarpone",
                "25 g Zucker",
                "0.5 TL Rosenwasser",
                "150 g Löffelbiskuits",
                "25 g Pistazien"
            ],
            preparationSteps: [
                "Mascarpone, Pistaziencreme, Zucker und Rosenwasser zu einer glatten Masse verrühren.",
                "Löffelbiskuits in einer Form auslegen, die Mascarpone-Creme darauf verteilen.",
                "Vorgang wiederholen, bis die Zutaten aufgebraucht sind.",
                "Mit gehackten Pistazien garnieren und kalt stellen."
            ],
            nutrients: {
                calories: 400,
                proteins: 6,
                carbs: 40,
                fats: 20
            },
            image:"http://193.196.53.31:8000/images/PistazienTiramisu.jpeg"
        },

        {
            name: "Cannelloni mit Hackfleisch",
            categories: ["Alle Rezepte"],
            preparationTime: "20 Min.",
            difficulty: "normal",
            ingredients: [
                "1 Zwiebeln",
                "2 Knoblauchzehe(n)",
                "35 g Basilikum",
                "70 g Parmesan",
                "15 ml Öl",
                "750 g Hackfleisch",
                "700 g passierte Tomaten",
                "0.5 TL Salz",
                "0.5 TL Pfeffer",
                "15 g Zucker",
                "25 g Butter",
                "15 g Mehl",
                "300 ml Milch",
                "70 g Frischkäse",
                "250 g Cannelloni"
            ],
            preparationSteps: [
                "Hackfleisch, Zwiebeln und Knoblauch in Öl anbraten.",
                "Passierte Tomaten, Salz, Pfeffer und Zucker hinzufügen und 10 Minuten köcheln lassen.",
                "Für die Béchamelsauce Butter schmelzen, Mehl einrühren, Milch langsam dazugeben und köcheln lassen.",
                "Frischkäse unter die Sauce mischen.",
                "Cannelloni mit der Hackfleischmasse füllen, in eine Auflaufform geben, Sauce darüber verteilen und mit Parmesan bestreuen.",
                "Bei 180°C ca. 25 Minuten backen."
            ],
            nutrients: {
                calories: 500,
                proteins: 25,
                carbs: 35,
                fats: 20
            },
            image:"http://193.196.53.31:8000/images/CanneloniMitHack.jpeg"
        },

        {
            name: "Entenbrust mit karamellisiertem Sauerkraut",
            categories: ["Alle Rezepte"],
            preparationTime: "35 Min.",
            difficulty: "normal",
            ingredients: [
                "750 g Kartoffeln",
                "350 g Sellerie",
                "0.5 TL Salz",
                "0.5 TL Pfeffer",
                "150 g Schalotten",
                "75 g Zucker",
                "850 g Sauerkraut",
                "500 g Entenbrust",
                "30 ml Öl",
                "25 g Butter",
                "200 ml Milch",
                "40 g Honig"
            ],
            preparationSteps: [
                "Kartoffeln und Sellerie schälen, in Würfel schneiden und in Salzwasser kochen.",
                "Schalotten fein hacken, in Butter anschwitzen, Zucker hinzufügen und karamellisieren.",
                "Sauerkraut hinzufügen und gut durchrühren.",
                "Entenbrust salzen, pfeffern und in Öl anbraten, bis sie goldbraun ist.",
                "Milch zu den Kartoffeln und Sellerie geben, zu einem Püree stampfen.",
                "Honig über die Entenbrust geben und zusammen mit Sauerkraut und Püree servieren."
            ],
            nutrients: {
                calories: 650,
                proteins: 40,
                carbs: 60,
                fats: 25
            },
            image:"http://193.196.53.31:8000/images/Entenbrust.jpeg"
        },

        {
            name: "Chili con Carne",
            categories: ["Alle Rezepte"],
            preparationTime: "30 Min.",
            difficulty: "normal",
            ingredients: [
                "2 Zwiebeln",
                "2 Knoblauchzehe(n)",
                "1 Dose Kidneybohnen",
                "1 Dose Mais",
                "15 ml Öl",
                "500 g Hackfleisch",
                "30 g Tomatenmark",
                "400 g Tomaten",
                "200 ml Gemüsebrühe",
                "35 g Petersilie",
                "0.5 TL Salz",
                "0.5 TL Pfeffer",
                "0.5 TL Kreuzkümmel",
                "10 g Zucker",
                "1 TL Tabasco",
                "150 g Saure Sahne"
            ],
            preparationSteps: [
                "Zwiebeln und Knoblauch fein hacken, in Öl anbraten.",
                "Hackfleisch hinzufügen und anbraten, bis es krümelig ist.",
                "Tomatenmark, Tomaten und Gemüsebrühe hinzufügen, 10 Minuten köcheln lassen.",
                "Bohnen und Mais abtropfen lassen und in den Topf geben.",
                "Mit Salz, Pfeffer, Kreuzkümmel, Zucker und Tabasco abschmecken.",
                "Mit gehackter Petersilie und einem Klecks saurer Sahne servieren."
            ],
            nutrients: {
                calories: 500,
                proteins: 35,
                carbs: 30,
                fats: 20
            },
            image:"http://193.196.53.31:8000/images/ChiliConCarne.jpeg"
        },

        {
            name: "Hähnchen Wraps",
            categories: ["Alle Rezepte"],
            preparationTime: "30 Min.",
            difficulty: "normal",
            ingredients: [
                "200 g Möhren",
                "1 Romana Salatherz",
                "320 g Hähnchenbrust",
                "15 ml Öl",
                "0.5 TL Salz",
                "0.5 TL Pfeffer",
                "1 TL Paprikapulver",
                "120 g Joghurt",
                "1 TL Currypulver",
                "1 Zitrone",
                "4 Tortillas"
            ],
            preparationSteps: [
                "Möhren raspeln und Salatblätter waschen.",
                "Hähnchenbrust in Streifen schneiden, mit Öl, Salz, Pfeffer und Paprikapulver marinieren.",
                "Hähnchen in einer Pfanne anbraten, bis es gar ist.",
                "Joghurt mit Currypulver und Zitronensaft mischen.",
                "Tortillas mit Joghurtsoße bestreichen, mit Möhren, Salat und Hähnchen belegen.",
                "Wraps zusammenrollen und servieren."
            ],
            nutrients: {
                calories: 400,
                proteins: 30,
                carbs: 25,
                fats: 15
            },
            image:"http://193.196.53.31:8000/images/HähnchenWraps.jpeg"
        },

        {
            name: "Lasagne",
            categories: ["Alle Rezepte"],
            preparationTime: "30 Min.",
            difficulty: "normal",
            ingredients: [
                "3 Zwiebeln",
                "2 Nelken",
                "1 Lorbeerblatt",
                "600 ml Milch",
                "1 Knoblauchzehe(n)",
                "30 ml Öl",
                "500 g Hackfleisch",
                "125 ml Rotwein",
                "800 g Tomaten",
                "0.5 TL Salz",
                "0.5 TL Pfeffer",
                "1 TL getrockneter Oregano",
                "60 g Butter",
                "60 g Mehl",
                "250 g Mozzarella",
                "50 g Parmesan",
                "12 Blätter Lasagne"
            ],
            preparationSteps: [
                "Hackfleisch mit Zwiebeln und Knoblauch anbraten.",
                "Tomaten, Rotwein, Nelken, Lorbeerblatt und Oregano hinzufügen und köcheln lassen.",
                "Butter schmelzen, Mehl einrühren, Milch dazugeben und eine Béchamelsauce zubereiten.",
                "In einer Form Lasagneblätter, Hackfleischsauce und Béchamelsauce schichten.",
                "Mit Mozzarella und Parmesan bestreuen.",
                "Bei 180°C ca. 40 Minuten backen."
            ],
            nutrients: {
                calories: 600,
                proteins: 35,
                carbs: 40,
                fats: 25
            },
            image:"http://193.196.53.31:8000/images/Lasagne.jpeg"
        },

        {
            name: "Omelett mit Gemüse-Feta-Füllung",
            categories: ["Alle Rezepte", "Vegetarisch"],
            preparationTime: "15 Min.",
            difficulty: "leicht",
            ingredients: [
                "8 Ei(er)",
                "100 ml Milch",
                "0.5 TL Salz",
                "0.5 TL Pfeffer",
                "200 g Cherrytomaten",
                "90 g Zucchini",
                "70 g Aubergine",
                "2 Knoblauchzehe(n)",
                "100 g schwarze Oliven",
                "30 ml Öl",
                "200 g Feta"
            ],
            preparationSteps: [
                "Eier, Milch, Salz und Pfeffer in einer Schüssel verquirlen.",
                "Cherrytomaten halbieren, Zucchini und Aubergine in kleine Würfel schneiden.",
                "Knoblauch schälen und fein hacken.",
                "In einer Pfanne Öl erhitzen und Knoblauch, Zucchini und Aubergine anbraten.",
                "Cherrytomaten und Oliven hinzufügen und kurz mitbraten.",
                "Die Gemüsemischung aus der Pfanne nehmen und beiseite stellen.",
                "In derselben Pfanne etwas Öl erhitzen und die Eimischung hineingießen.",
                "Wenn das Omelett fast fest ist, die Gemüsemischung und den zerbröckelten Feta auf eine Hälfte legen.",
                "Das Omelett falten und servieren."
            ],
            nutrients: {
                calories: 350,
                proteins: 20,
                carbs: 10,
                fats: 25
            },
            image:"http://193.196.53.31:8000/images/OmelettMitGF.jpeg"
        },

        {
            name: "Smoothie Bowl",
            categories: ["Alle Rezepte", "Vegan", "Vegetarisch", "Dessert"],
            preparationTime: "10 Min.",
            difficulty: "leicht",
            ingredients: [
                "45 g Apfel",
                "50 g Bananen",
                "50 g Blattspinat",
                "60 g Haferflocken",
                "150 ml Kokosmilch",
                "50 g Kiwis",
                "40 g Chiasamen",
                "125 g Blaubeeren",
                "40 g Mandelblättchen"
            ],
            preparationSteps: [
                "Apfel, Bananen, Blattspinat und Kokosmilch in einen Mixer geben und glatt pürieren.",
                "Die Mischung in eine Schüssel geben.",
                "Kiwis schälen und in Scheiben schneiden.",
                "Haferflocken, Chiasamen, Blaubeeren, Kiwis und Mandelblättchen auf dem Smoothie verteilen.",
                "Sofort servieren."
            ],
            nutrients: {
                calories: 300,
                proteins: 8,
                carbs: 40,
                fats: 12
            },
            image:"http://193.196.53.31:8000/images/SmoothieBowl.jpeg"
        },

        {
            name: "Quinoa Porridge",
            categories: ["Alle Rezepte", "Vegetarisch"],
            preparationTime: "10 Min.",
            difficulty: "leicht",
            ingredients: [
                "500 ml Milch",
                "250 g Quinoa",
                "5 g Zimt",
                "40 g Honig",
                "50 g Bananen",
                "200 g Beerenmix"
            ],
            preparationSteps: [
                "Milch in einem Topf erhitzen.",
                "Quinoa hinzufügen und für 10 Minuten köcheln lassen, bis die Flüssigkeit aufgesogen ist.",
                "Zimt und Honig unterrühren.",
                "Bananen in Scheiben schneiden.",
                "Das Porridge in Schüsseln geben und mit Bananen und Beerenmix garnieren.",
                "Sofort servieren."
            ],
            nutrients: {
                calories: 280,
                proteins: 10,
                carbs: 45,
                fats: 6
            },
            image:"http://193.196.53.31:8000/images/QuinoaPorridge.jpeg"
        },

        {
            name: "Chili sin Carne",
            categories: ["Alle Rezepte", "Vegetarisch"],
            preparationTime: "35 Min.",
            difficulty: "normal",
            ingredients: [
                "400 g Kidneybohnen",
                "400 g Mais",
                "400 g Tomaten",
                "80 g Paprikas",
                "1 Zwiebel",
                "2 Knoblauchzehe(n)",
                "15 ml Öl",
                "1 TL Kreuzkümmel",
                "1 TL Paprikapulver",
                "1 TL Chiliflocken",
                "0.5 TL Salz",
                "0.5 TL Pfeffer"
            ],
            preparationSteps: [
                "Zwiebel und Knoblauch schälen und fein hacken.",
                "Paprika waschen und in kleine Würfel schneiden.",
                "In einem großen Topf Öl erhitzen und Zwiebel, Knoblauch und Paprika darin anbraten.",
                "Tomaten, Kidneybohnen und Mais hinzufügen.",
                "Kreuzkümmel, Paprikapulver, Chiliflocken, Salz und Pfeffer hinzufügen.",
                "Alles gut vermischen und für 20 Minuten köcheln lassen.",
                "Heiß servieren, zum Beispiel mit Reis oder Tortilla-Chips."
            ],
            nutrients: {
                calories: 220,
                proteins: 9,
                carbs: 35,
                fats: 5
            },
            image:"http://193.196.53.31:8000/images/ChiliSinCarne.jpeg"
        },

        {
            name: "Carbonara",
            categories: ["Alle Rezepte", "International"],
            preparationTime: "20 Min.",
            difficulty: "leicht",
            ingredients: [
                "400 g Spaghetti",
                "150 g Speck",
                "2 Ei(er)",
                "100 ml Sahne",
                "50 g Parmesan",
                "1 Knoblauchzehe(n)",
                "15 ml Öl",
                "0.5 TL Salz",
                "0.5 TL Pfeffer"
            ],
            preparationSteps: [
                "Spaghetti in kochendem Salzwasser al dente kochen.",
                "Speck in kleine Streifen schneiden.",
                "Knoblauch schälen und fein hacken.",
                "In einer Pfanne Öl erhitzen und Speck mit Knoblauch anbraten.",
                "Eier und Sahne in einer Schüssel verquirlen.",
                "Die gekochten Spaghetti abgießen und in die Pfanne mit dem Speck geben.",
                "Die Ei-Sahne-Mischung hinzufügen und gut vermischen.",
                "Mit Salz und Pfeffer abschmecken und mit Parmesan bestreuen.",
                "Sofort servieren."
            ],
            nutrients: {
                calories: 450,
                proteins: 18,
                carbs: 50,
                fats: 20
            },
            image:"http://193.196.53.31:8000/images/Carbonara.jpeg"
        },

        {
            name: "Stir-Fry mit Gemüse und Tofu",
            categories: ["Alle Rezepte", "Vegetarisch"],
            preparationTime: "40 Min.",
            difficulty: "normal",
            ingredients: [
                "300 g Tofu",
                "85 g Brokkoli",
                "60 g Möhren",
                "40 g Paprikas",
                "35 g Zucchini",
                "50 g Frühlingszwiebeln",
                "45 ml Sojasauce",
                "30 ml Sesamöl",
                "10 g Ingwer",
                "2 Knoblauchzehe(n)",
                "10 g Honig",
                "200 g Reis",
            ],
            preparationSteps: [
                "Reis nach Packungsanweisung kochen.",
                "Tofu in Würfel schneiden und in einer Pfanne mit Sesamöl anbraten.",
                "Brokkoli, Möhren, Paprikas und Zucchini in mundgerechte Stücke schneiden.",
                "Ingwer und Knoblauch schälen und fein hacken.",
                "In einer großen Pfanne Sesamöl erhitzen und Ingwer, Knoblauch und Gemüse anbraten.",
                "Tofu, Sojasauce und Honig hinzufügen und alles gut vermischen.",
                "Mit Reis servieren."
            ],
            nutrients: {
                calories: 300,
                proteins: 15,
                carbs: 35,
                fats: 10
            },
            image:"http://193.196.53.31:8000/images/Stir-FryGemüseTofu.jpeg"
        },

        {
            name: "Nachos mit Käsesauce",
            categories: ["Alle Rezepte", "Vegetarisch"],
            preparationTime: "10 Min.",
            difficulty: "normal",
            ingredients: [
                "150 g Tortilla-Chips",
                "100 g Käse",
                "50 ml Milch",
                "5 g Butter"
            ],
            preparationSteps: [
                "Käse reiben und zusammen mit Milch und Butter in einem Topf erhitzen.",
                "Unter ständigem Rühren schmelzen lassen, bis eine glatte Käsesauce entsteht.",
                "Tortilla-Chips auf einem Teller anrichten und mit der warmen Käsesauce servieren."
            ],
            nutrients: {
                calories: 350,
                proteins: 8,
                carbs: 25,
                fats: 22
            },
            image:"http://193.196.53.31:8000/images/NachosKäsesauce.jpeg"
        },

        {
            name: "Tiramisu",
            categories: ["Alle Rezepte", "International", "Vegetarisch", "Dessert"],
            preparationTime: "30 Min.",
            difficulty: "normal",
            ingredients: [
                "250 g Mascarpone",
                "200 ml Sahne",
                "2 Ei(er)",
                "100 g Zucker",
                "200 ml Espresso",
                "200 g Löffelbiskuits",
                "30 ml Amaretto",
                "10 g Kakaopulver"
            ],
            preparationSteps: [
                "Sahne steif schlagen und beiseitestellen.",
                "Eigelb mit Zucker cremig rühren, Mascarpone hinzufügen und verrühren.",
                "Sahne unter die Mascarpone-Creme heben.",
                "Espresso mit Amaretto mischen und die Löffelbiskuits kurz eintauchen.",
                "Löffelbiskuits abwechselnd mit der Creme in einer Form schichten.",
                "Mit Kakaopulver bestäuben und mindestens 2 Stunden kühlen."
            ],
            nutrients: {
                calories: 450,
                proteins: 6,
                carbs: 40,
                fats: 30
            },
            image:"http://193.196.53.31:8000/images/Tiramisu.jpeg"
        },

        {
            name: "Pad Thai",
            categories: ["Alle Rezepte", "International"],
            preparationTime: "50 Min.",
            difficulty: "normal",
            ingredients: [
                "200 g Reisnudeln",
                "2 Ei(er)",
                "200 g Garnelen",
                "40 g Karotte",
                "50 g Sojasprossen",
                "50 g Erdnüsse",
                "45 ml Sojasauce",
                "30 ml Tamarindenpaste"
            ],
            preparationSteps: [
                "Reisnudeln nach Packungsanweisung einweichen und abtropfen lassen.",
                "Eier in einer Pfanne verquirlen und zu Rührei braten.",
                "Garnelen und Karotten hinzufügen und anbraten.",
                "Nudeln, Sojasprossen, Sojasauce und Tamarindenpaste hinzufügen und alles gut vermengen.",
                "Mit gehackten Erdnüssen bestreuen und servieren."
            ],
            nutrients: {
                calories: 480,
                proteins: 25,
                carbs: 50,
                fats: 15
            },
            image:"http://193.196.53.31:8000/images/PadThai.jpeg"
        },

        {
            name: "Bibimbap",
            categories: ["Alle Rezepte", "Vegetarisch"],
            preparationTime: "50 Min.",
            difficulty: "normal",
            ingredients: [
                "400 g Reis",
                "300 g Tofu",
                "50 g Zucchini",
                "40 g Karotte",
                "200 g Spinat",
                "200 g Pilze",
                "4 Ei(er)",
                "2 Knoblauchzehe(n)",
                "60 ml Sojasauce",
                "30 ml Sesamöl",
                "15 g Zucker",
                "30 g Gochujang",
                "10 g Sesam",
                "50 g Frühlingszwiebeln"
            ],
            preparationSteps: [
                "Reis kochen und warmhalten.",
                "Gemüse klein schneiden und separat in Sesamöl anbraten.",
                "Tofu würfeln und knusprig anbraten.",
                "Gochujang mit Sojasauce, Zucker und etwas Wasser zu einer Soße verrühren.",
                "Spiegeleier braten.",
                "Reis in eine Schüssel geben, Gemüse, Tofu und Spiegelei darauf anrichten.",
                "Mit Gochujang-Soße und Sesam bestreuen."
            ],
            nutrients: {
                calories: 550,
                proteins: 20,
                carbs: 65,
                fats: 15
            },
            image:"http://193.196.53.31:8000/images/Bibimbap.jpeg"
        },

        {
            name: "Mediterrane Gemüselasagne",
            categories: ["Alle Rezepte", "Vegetarisch"],
            preparationTime: "35 Min.",
            difficulty: "normal",
            ingredients: [
                "200 g Blätter Lasagne",
                "45 g Zucchini",
                "50 g Aubergine",
                "50 g Paprikas",
                "200 g passierte Tomaten",
                "100 g Mozzarella"
            ],
            preparationSteps: [
                "Gemüse in Würfel schneiden und in einer Pfanne anbraten.",
                "Mit passierten Tomaten vermischen und mit Salz und Pfeffer abschmecken.",
                "In einer Auflaufform abwechselnd Lasagneblätter, Gemüse und Mozzarella schichten.",
                "Bei 180°C im Ofen ca. 25 Minuten backen.",
                "Heiß servieren."
            ],
            nutrients: {
                calories: 400,
                proteins: 15,
                carbs: 50,
                fats: 15
            },
            image:"http://193.196.53.31:8000/images/MediterraneGemüselasagne.jpeg"
        },

        {
            name: "Maultaschen",
            categories: ["Alle Rezepte"],
            preparationTime: "40 Min.",
            difficulty: "normal",
            ingredients: [
                "300 g Mehl",
                "3 Ei(er)",
                "300 g Hackfleisch",
                "200 g Spinat",
                "1 Zwiebeln",
                "1 Brötchen",
                "0.5 TL Salz",
                "0.5 TL Pfeffer",
                "1000 ml Gemüsebrühe"
            ],
            preparationSteps: [
                "Mehl, Eier und eine Prise Salz zu einem glatten Teig verkneten.",
                "Zwiebeln würfeln, Hackfleisch und Spinat in einer Pfanne anbraten.",
                "Mit Salz und Pfeffer würzen und abkühlen lassen.",
                "Den Teig dünn ausrollen und mit der Hackfleisch-Spinat-Mischung füllen.",
                "Den Teig zusammenklappen und Maultaschen formen.",
                "In der heißen Gemüsebrühe ca. 15 Minuten ziehen lassen."
            ],
            nutrients: {
                calories: 320,
                proteins: 15,
                carbs: 35,
                fats: 10
            },
            image:"http://193.196.53.31:8000/images/Maultaschen.jpeg"
        },

        {
            name: "Chicken Wings",
            categories: ["Alle Rezepte"],
            preparationTime: "20 Min.",
            difficulty: "normal",
            ingredients: [
                "1000 g Hähnchenflügel",
                "30 ml BBQ-Sauce",
                "1 TL Paprikapulver",
                "1 TL Knoblauchpulver",
                "15 ml Öl",
                "0.5 TL Salz",
                "0.5 TL Pfeffer"
            ],
            preparationSteps: [
                "Hähnchenflügel mit Paprikapulver, Knoblauchpulver, Salz und Pfeffer würzen.",
                "Öl in einer Pfanne erhitzen und die Flügel knusprig anbraten.",
                "BBQ-Sauce hinzufügen und die Flügel damit glasieren.",
                "Im Ofen bei 200°C ca. 10 Minuten backen."
            ],
            nutrients: {
                calories: 450,
                proteins: 30,
                carbs: 5,
                fats: 35
            },
            image:"http://193.196.53.31:8000/images/ChickenWings.jpeg"
        },

        {
            name: "Schwäbische Käsespätzle",
            categories: ["Alle Rezepte"],
            preparationTime: "35 Min.",
            difficulty: "normal",
            ingredients: [
                "400 g Mehl",
                "4 Ei(er)",
                "100 ml Wasser",
                "300 g Käse",
                "1 Zwiebeln",
                "30 g Butter",
                "0.5 TL Salz",
                "0.5 TL Pfeffer"
            ],
            preparationSteps: [
                "Mehl, Eier, Wasser und eine Prise Salz zu einem glatten Teig verrühren.",
                "Teig durch eine Spätzlepresse in kochendes Wasser drücken und Spätzle garen.",
                "Zwiebeln in Butter anbraten, bis sie goldbraun sind.",
                "Spätzle schichtweise mit Käse in eine Form geben und im Ofen bei 180°C überbacken.",
                "Mit Röstzwiebeln servieren."
            ],
            nutrients: {
                calories: 400,
                proteins: 20,
                carbs: 45,
                fats: 15
            },
            image:"http://193.196.53.31:8000/images/SchwäbischeKäsespätzle.jpeg"
        },

        {
            name: "Tapas-Platte",
            categories: ["Alle Rezepte", "International"],
            preparationTime: "30 Min.",
            difficulty: "normal",
            ingredients: [
                "100 g Serranoschinken",
                "100 g Chorizo",
                "100 g Manchego",
                "200 g grüne Oliven",
                "200 g eingelegte Paprika",
                "200 g Kartoffeln",
                "100 g Datteln",
                "100 g Speck",
                "1 Baguette",
                "30 ml Öl",
                "1 Knoblauchzehe(n)"
            ],
            preparationSteps: [
                "Kartoffeln kochen und in Scheiben schneiden.",
                "Datteln mit Speck umwickeln und anbraten.",
                "Baguette in Scheiben schneiden und mit Knoblauchöl bestreichen.",
                "Serranoschinken, Chorizo, Manchego, Oliven und Paprika auf einem Teller anrichten.",
                "Alles zusammen servieren."
            ],
            nutrients: {
                calories: 600,
                proteins: 25,
                carbs: 40,
                fats: 35
            },
            image:"http://193.196.53.31:8000/images/Tapas-Platte.jpeg"
        },

        {
            name: "Pesto alla Genovese",
            categories: ["Alle Rezepte", "International", "Vegetarisch"],
            preparationTime: "20 Min.",
            difficulty: "normal",
            ingredients: [
                "50 g Basilikum",
                "50 g Pinienkerne",
                "50 g Parmesan",
                "2 Knoblauchzehe(n)",
                "100 ml Öl",
                "0.5 TL Salz",
                "0.5 TL Pfeffer"
            ],
            preparationSteps: [
                "Basilikum, Pinienkerne, Knoblauch und Parmesan in einen Mixer geben.",
                "Öl hinzufügen und alles zu einer glatten Paste mixen.",
                "Mit Salz und Pfeffer abschmecken.",
                "Direkt mit Pasta servieren."
            ],
            nutrients: {
                calories: 250,
                proteins: 8,
                carbs: 3,
                fats: 23
            },
            image:"http://193.196.53.31:8000/images/PestoGenovese.jpeg"
        },
        {
            name: "Bananenbrot",
            categories: ["Alle Rezepte","Vegetarisch", "Dessert","Vegan"],
            preparationTime: "40 Min.",
            difficulty: "normal",
            ingredients: [
                "150 g Bananen",
                "200 g Mehl",
                "100 g Zucker",
                "50 ml Öl",
                "15 g Backpulver",
                "1 TL Zimt",
                "200g Walnüsse"
            ],
            preparationSteps: [
                "Backofen auf 180°C vorheizen.",
                "Bananen in einer Schüssel zerdrücken.",
                "Mehl, Zucker, Öl, Backpulver und Zimt hinzufügen und gut vermischen.",
                "Walnüsse grob hacken und unter den Teig heben.",
                "Den Teig in eine gefettete Kastenform geben.",
                "Im vorgeheizten Backofen für 30-35 Minuten backen, bis ein Zahnstocher sauber herauskommt.",
                "Abkühlen lassen und in Scheiben schneiden."
            ],
            nutrients: {
                calories: 250,
                proteins: 5,
                carbs: 35,
                fats: 10
            },
            image:"http://193.196.53.31:8000/images/Bananenbrot.jpeg"
        },

        {
            name: "Brotknödel aus altem Brot",
            categories: ["Alle Rezepte", "Vegetarisch"],
            preparationTime: "20 Min.",
            difficulty: "normal",
            ingredients: [
                "300 g Brot",
                "200 ml Milch",
                "2 Ei(er)",
                "1 Zwiebeln",
                "30 g Butter",
                "15 g Petersilie",
                "0.5 TL Salz",
                "0.5 TL Pfeffer",
            ],
            preparationSteps: [
                "Brot in kleine Würfel schneiden und in eine Schüssel geben.",
                "Milch erhitzen und über die Brotwürfel gießen. 10 Minuten einweichen lassen.",
                "Zwiebeln schälen und fein hacken.",
                "Butter in einer Pfanne erhitzen und die Zwiebeln darin glasig dünsten.",
                "Petersilie waschen, hacken und zu den Brotwürfeln geben.",
                "Die gedünsteten Zwiebeln, Eier, Salz und Pfeffer zu den Brotwürfeln geben und alles gut vermischen.",
                "Aus der Masse gleichmäßige Knödel formen.",
                "In einem großen Topf Salzwasser zum Kochen bringen und die Knödel darin für 15-20 Minuten köcheln lassen.",
                "Die Knödel mit einer Schaumkelle herausheben und servieren."
            ],
            nutrients: {
                calories: 200,
                proteins: 8,
                carbs: 25,
                fats: 7
            },
            image:"http://193.196.53.31:8000/images/BrotknödelBrot.jpeg"
        },

        {
            name: "Türkische Pasta",
            categories: ["Alle Rezepte", "International"],
            preparationTime: "30 Min.",
            difficulty: "normal",
            ingredients: [
                "400 g Pasta",
                "30 ml Öl",
                "3 Knoblauchzehe(n)",
                "200 g Joghurt",
                "0.5 TL Salz",
                "0.5 TL Pfeffer",
                "1 TL Chiliflocken",
                "1 TL Paprikapulver",
                "30 g Butter",
                "15 g Petersilie",
                "200 g Hackfleisch"
            ],
            preparationSteps: [
                "Pasta in kochendem Salzwasser al dente kochen.",
                "In einer Pfanne Öl erhitzen und das Hackfleisch anbraten.",
                "Knoblauch schälen und fein hacken, dann zum Hackfleisch geben.",
                "Chiliflocken, Paprikapulver, Salz und Pfeffer hinzufügen und gut vermischen.",
                "Butter in einer kleinen Pfanne schmelzen und die Petersilie darin kurz anbraten.",
                "Die gekochte Pasta mit dem Hackfleisch vermischen.",
                "Joghurt darübergeben und mit der Petersilien-Butter-Mischung garnieren.",
                "Sofort servieren."
            ],
            nutrients: {
                calories: 400,
                proteins: 20,
                carbs: 45,
                fats: 15
            },
            image:"http://193.196.53.31:8000/images/TürkischePasta.jpeg"
        },

        {
            name: "French Toasts",
            categories: ["Alle Rezepte", "Vegetarisch", "Dessert"],
            preparationTime: "10 Min.",
            difficulty: "normal",
            ingredients: [
                "2 Ei(er)",
                "50 ml Milch",
                "40 g Zucker",
                "1 TL Zimt",
                "8 scheiben Toastbrot",
                "80 g Margarine",
                "100 g Himbeeren"
            ],
            preparationSteps: [
                "Eier, Milch, Zucker und Zimt in einer Schüssel verquirlen.",
                "Die Toastbrotscheiben in die Eimischung tauchen, bis sie gut bedeckt sind.",
                "In einer Pfanne Margarine erhitzen und die getauchten Brotscheiben von beiden Seiten goldbraun braten.",
                "Die French Toasts mit Himbeeren garnieren und servieren."
            ],
            nutrients: {
                calories: 300,
                proteins: 8,
                carbs: 40,
                fats: 12
            },
            image:"http://193.196.53.31:8000/images/FrenchToasts.jpeg"
        }  ];

    try {
        // Insert all predefined recipes into the database
        await Recipe.insertMany(existingRecipes);
        console.log("Alle Rezepte wurden erfolgreich hinzugefügt!");
    } catch (error) {
        // Handle errors during the migration process
        console.error("Fehler bei der Migration der Rezepte:", error);
    } finally {
        // Close the database connection after migration
        mongoose.connection.close();
    }
});
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'recipes.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error("Error opening database " + err.message);
    } else {
        console.log("Connected to the SQLite database.");
        initDb();
    }
});

function initDb() {
    db.serialize(() => {
        db.run(`CREATE TABLE IF NOT EXISTS recipes (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            description TEXT,
            instructions TEXT NOT NULL,
            image_url TEXT
        )`);

        db.run(`CREATE TABLE IF NOT EXISTS ingredients (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL UNIQUE
        )`);

        db.run(`CREATE TABLE IF NOT EXISTS recipe_ingredients (
            recipe_id TEXT NOT NULL,
            ingredient_id TEXT NOT NULL,
            quantity TEXT,
            unit TEXT,
            PRIMARY KEY (recipe_id, ingredient_id),
            FOREIGN KEY(recipe_id) REFERENCES recipes(id),
            FOREIGN KEY(ingredient_id) REFERENCES ingredients(id)
        )`, () => {
            db.get(`SELECT COUNT(*) as count FROM recipes`, (err, row) => {
                if (row && row.count === 0) {
                    seedData();
                }
            });
        });
    });
}

function seedData() {
    console.log("Seeding initial data...");
    
    const insertRecipe = db.prepare(`INSERT INTO recipes (id, name, description, instructions, image_url) VALUES (?, ?, ?, ?, ?)`);
    insertRecipe.run('R1', 'Fried Eggs', 'Classic sunny-side up eggs', '1. Heat oil in pan.\n2. Crack eggs.\n3. Fry until whites are set.\n4. Sprinkle salt.', 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&q=80');
    insertRecipe.run('R2', 'Chicken Broccoli Stir-fry', 'Healthy and quick stir-fry', '1. Cut chicken into cubes.\n2. Stir fry chicken until brown.\n3. Add broccoli and soy sauce.\n4. Cook for 5 mins.', 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80');
    insertRecipe.run('R3', 'Tomato Soup', 'Warm and comforting soup', '1. Chop tomatoes and onion.\n2. Sauté garlic and onion.\n3. Add tomatoes and simmer.\n4. Blend until smooth.', 'https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80');
    insertRecipe.finalize();

    const insertIng = db.prepare(`INSERT INTO ingredients (id, name) VALUES (?, ?)`);
    insertIng.run('I1', 'egg');
    insertIng.run('I2', 'oil');
    insertIng.run('I3', 'salt');
    insertIng.run('I4', 'chicken breast');
    insertIng.run('I5', 'broccoli');
    insertIng.run('I6', 'soy sauce');
    insertIng.run('I7', 'tomato');
    insertIng.run('I8', 'garlic');
    insertIng.run('I9', 'onion');
    insertIng.run('I10', 'carrot');
    insertIng.run('I11', 'potato');
    insertIng.finalize();

    const insertMap = db.prepare(`INSERT INTO recipe_ingredients (recipe_id, ingredient_id, quantity, unit) VALUES (?, ?, ?, ?)`);
    insertMap.run('R1', 'I1', '2', 'pcs');
    insertMap.run('R1', 'I2', '1', 'tbsp');
    insertMap.run('R1', 'I3', '1', 'pinch');
    
    insertMap.run('R2', 'I4', '200', 'g');
    insertMap.run('R2', 'I5', '100', 'g');
    insertMap.run('R2', 'I6', '2', 'tbsp');
    
    insertMap.run('R3', 'I7', '3', 'pcs');
    insertMap.run('R3', 'I8', '2', 'cloves');
    insertMap.run('R3', 'I9', '1', 'pcs');
    insertMap.finalize();
}

module.exports = db;

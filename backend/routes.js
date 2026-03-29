const express = require('express');
const router = express.Router();
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const { GoogleGenAI } = require('@google/genai');
const db = require('./database');

// Configure Multer for processing multipart/form-data images
const upload = multer({ dest: 'uploads/' });

// Initialize Gemini (Will read GEMINI_API_KEY from env implicitly, or handle missing key safely)
let ai;
try {
    ai = new GoogleGenAI({});
} catch (e) {
    console.warn("GoogleGenAI initialized without API key! The /upload-image endpoint will fail until configured.");
}

router.post('/upload-image', upload.single('image'), async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No image provided or invalid format.' });
    }

    try {
        if (!process.env.GEMINI_API_KEY) {
            fs.unlinkSync(req.file.path);
            return res.status(500).json({ error: 'GEMINI_API_KEY is not configured in the Backend.' });
        }

        const fileContent = fs.readFileSync(req.file.path);
        const base64Data = fileContent.toString('base64');
        const mimeType = req.file.mimetype;

        const prompt = `
You are a chef AI. Identify raw food ingredients in this image.
If no food found, return exactly: {"identifiedIngredients": [], "suggestedRecipes": []}
Otherwise, suggest 2 concise recipes.
Return ONLY valid JSON (no markdown).
{
  "identifiedIngredients": ["ingredient1"],
  "suggestedRecipes": [
    {
      "name": "Recipe Name",
      "description": "Short description.",
      "match_count": 1,
      "ingredients": [
        {"name": "ingredient1", "quantity": "1", "unit": "pcs"}
      ],
      "instructions": ["Step 1"]
    }
  ]
}
IMPORTANT: Keep instructions incredibly brief (max 2 steps). Limit output size.`;

        const result = await ai.models.generateContent({
            model: 'gemini-3.1-pro-preview',
            contents: [
                {
                    role: 'user',
                    parts: [
                        { text: prompt },
                        { inlineData: { data: base64Data, mimeType: mimeType } }
                    ]
                }
            ],
            config: {
                responseMimeType: "application/json",
                maxOutputTokens: 8192
            }
        });

        const textResponse = result.text.trim();

        let aiData;
        try {
            aiData = JSON.parse(textResponse);
        } catch (e) {
            console.error("Gemini output could not be parsed as JSON:", textResponse);
             // Fallback to empty if parsing fails
            aiData = { identifiedIngredients: [], suggestedRecipes: [] };
        }

        try { if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path); } catch(e) {} // Clean up image safely

        if (!aiData.identifiedIngredients || aiData.identifiedIngredients.length === 0) {
            return res.status(200).json({ success: true, identifiedIngredients: [], suggestedRecipes: [] });
        }

        // Dynamically save generated recipes to DB so that GET /recipes/:id works!
        const savedRecipes = [];

        // Note: we run these inserts sequentially for simplicity to ensure they complete
        // before we return, but using Promises
        for (const r of aiData.suggestedRecipes) {
            if (!r || !r.name) continue; // Safety check

            const recipeId = 'AI_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
            const instructionsText = r.instructions ? r.instructions.join('\\n') : '';
            
            let finalImageUrl = 'https://placehold.co/800x600?text=Recipe';
            try {
                const imageResult = await ai.models.generateImages({
                    model: 'imagen-4.0-fast-generate-001',
                    prompt: `Delicious food photography of a dish called: ${r.name}. High quality, appetizing, studio lighting, hyperrealistic.`,
                    config: {
                        numberOfImages: 1,
                        outputMimeType: 'image/jpeg',
                        aspectRatio: '16:9'
                    }
                });
                
                if (imageResult.generatedImages && imageResult.generatedImages.length > 0) {
                    const base64String = imageResult.generatedImages[0].image.imageBytes;
                    const fileName = `recipe_${recipeId}.jpg`;
                    const filePath = path.join(__dirname, 'uploads', fileName);
                    
                    if (!fs.existsSync(path.join(__dirname, 'uploads'))) {
                        fs.mkdirSync(path.join(__dirname, 'uploads'), { recursive: true });
                    }
                    
                    fs.writeFileSync(filePath, Buffer.from(base64String, 'base64'));
                    finalImageUrl = `http://localhost:3001/uploads/${fileName}`;
                }
            } catch (err) {
                console.error("Image generation failed for", r.name, err);
            }
            
            await new Promise((resolve, reject) => {
                db.run(
                    `INSERT INTO recipes (id, name, description, instructions, image_url) VALUES (?, ?, ?, ?, ?)`,
                    [recipeId, r.name, r.description || '', instructionsText, finalImageUrl],
                    function(err) {
                        if (err) return reject(err);
                        resolve();
                    }
                );
            });

            if (r.ingredients && Array.isArray(r.ingredients)) {
                for (const ing of r.ingredients) {
                    if (!ing || !ing.name) continue; // Safety check against malformed JSON item

                    const ingId = 'ING_' + Math.floor(Math.random() * 1000000);
                    // Insert ingredient (Ignoring unique constraint conflict by using INSERT OR IGNORE)
                    await new Promise((resolve) => {
                        db.run(`INSERT OR IGNORE INTO ingredients (id, name) VALUES (?, ?)`, [ingId, ing.name.toLowerCase()], resolve);
                    });

                    // We need to fetch the ID of the ingredient (either it was just inserted or already existed)
                    const actualIngId = await new Promise((resolve) => {
                        db.get(`SELECT id FROM ingredients WHERE name = ?`, [ing.name.toLowerCase()], (err, row) => {
                            resolve(row ? row.id : ingId);
                        });
                    });

                    // Map it to recipe
                    await new Promise((resolve) => {
                        db.run(
                            `INSERT INTO recipe_ingredients (recipe_id, ingredient_id, quantity, unit) VALUES (?, ?, ?, ?)`,
                            [recipeId, actualIngId, ing.quantity, ing.unit],
                            resolve
                        );
                    });
                }
            }

            savedRecipes.push({
                id: recipeId,
                name: r.name,
                image_url: finalImageUrl,
                match_count: r.match_count || aiData.identifiedIngredients.length
            });
        }

        res.json({
            success: true,
            identifiedIngredients: aiData.identifiedIngredients,
            suggestedRecipes: savedRecipes
        });

    } catch (error) {
        console.error('Error processing image:', error);
        try { if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path); } catch(e) {}
        res.status(500).json({ error: 'Failed to process the image with AI. Please try again later.' });
    }
});

router.get('/recipes/:id', (req, res) => {
    const recipeId = req.params.id;
    
    db.get(`SELECT * FROM recipes WHERE id = ?`, [recipeId], (err, recipe) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        if (!recipe) return res.status(404).json({ error: 'Recipe not found' });

        db.all(`
            SELECT i.name, ri.quantity, ri.unit
            FROM recipe_ingredients ri
            JOIN ingredients i ON ri.ingredient_id = i.id
            WHERE ri.recipe_id = ?
        `, [recipeId], (err, ingredients) => {
            if (err) return res.status(500).json({ error: 'Database error' });
            
            recipe.ingredients = ingredients;
            recipe.instructions = recipe.instructions.split('\\n');
            res.json(recipe);
        });
    });
});

// ------------------- CRUD API cho Recipes -------------------

// CREATE RECIPE (Thêm thủ công)
router.post('/recipes', (req, res) => {
    const { name, description, instructions, image_url, ingredients } = req.body;
    if (!name) return res.status(400).json({ error: 'Recipe name is required' });

    const recipeId = 'REC_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
    const instructionsStr = Array.isArray(instructions) ? instructions.join('\\n') : (instructions || '');

    db.run(
        `INSERT INTO recipes (id, name, description, instructions, image_url) VALUES (?, ?, ?, ?, ?)`,
        [recipeId, name, description || '', instructionsStr, image_url || 'https://placehold.co/800x600?text=Recipe'],
        function(err) {
            if (err) return res.status(500).json({ error: 'Failed to insert recipe' });

            if (ingredients && Array.isArray(ingredients) && ingredients.length > 0) {
                // Đơn giản hóa: bỏ qua kiểm tra ingredient_id trùng để dễ làm.
                // Thực tế nên insert từng nguyên liệu.
            }
            res.json({ success: true, id: recipeId, name });
        }
    );
});

// GET ALL RECIPES (Đọc danh sách)
router.get('/recipes', (req, res) => {
    db.all(`SELECT id, name, description, image_url FROM recipes ORDER BY id DESC`, [], (err, rows) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        res.json(rows || []);
    });
});

// GET SINGLE RECIPE (Đọc chi tiết) - Đã có sẵn phía trên (lines: /recipes/:id)

// UPDATE RECIPE (Sửa)
router.put('/recipes/:id', (req, res) => {
    const { name, description, instructions, image_url } = req.body;
    const recipeId = req.params.id;

    const instructionsStr = Array.isArray(instructions) ? instructions.join('\\n') : (instructions || '');

    db.run(
        `UPDATE recipes SET name = coalesce(?, name), description = coalesce(?, description), instructions = coalesce(?, instructions), image_url = coalesce(?, image_url) WHERE id = ?`,
        [name, description, instructionsStr, image_url, recipeId],
        function(err) {
            if (err) return res.status(500).json({ error: 'Database error' });
            res.json({ success: true });
        }
    );
});

// DELETE RECIPE (Xóa)
router.delete('/recipes/:id', (req, res) => {
    const recipeId = req.params.id;
    
    // Tìm ảnh và xóa file ảnh local nếu có
    db.get(`SELECT image_url FROM recipes WHERE id = ?`, [recipeId], (err, row) => {
        if (!err && row && row.image_url) {
            if (row.image_url.includes('/uploads/')) {
                const fileName = row.image_url.split('/uploads/')[1];
                const filePath = path.join(__dirname, 'uploads', fileName);
                try {
                    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
                } catch(e) {
                    console.error("Failed to delete unused recipe image:", e);
                }
            }
        }

        // Xóa ingredients map trước (Foreign key constraint)
        db.run(`DELETE FROM recipe_ingredients WHERE recipe_id = ?`, [recipeId], (err) => {
            if (err) return res.status(500).json({ error: 'Failed to delete recipe maps' });
            
            db.run(`DELETE FROM recipes WHERE id = ?`, [recipeId], (err) => {
                if (err) return res.status(500).json({ error: 'Failed to delete recipe' });
                res.json({ success: true });
            });
        });
    });
});

// GENERATE IMAGE MANUALLY
router.post('/generate-image', async (req, res) => {
    const { prompt } = req.body;
    if (!prompt) return res.status(400).json({ error: 'Prompt is required' });

    try {
        const imageResult = await ai.models.generateImages({
            model: 'imagen-4.0-fast-generate-001',
            prompt: `Delicious food photography of a dish called: ${prompt}. High quality, appetizing, studio lighting, hyperrealistic.`,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/jpeg',
                aspectRatio: '16:9'
            }
        });

        if (imageResult.generatedImages && imageResult.generatedImages.length > 0) {
            const base64String = imageResult.generatedImages[0].image.imageBytes;
            const fileName = `manual_${Date.now()}_${Math.floor(Math.random() * 1000)}.jpg`;
            const filePath = path.join(__dirname, 'uploads', fileName);
            
            if (!fs.existsSync(path.join(__dirname, 'uploads'))) {
                fs.mkdirSync(path.join(__dirname, 'uploads'), { recursive: true });
            }
            
            fs.writeFileSync(filePath, Buffer.from(base64String, 'base64'));
            res.json({ imageUrl: `http://localhost:3001/uploads/${fileName}` });
        } else {
            res.status(500).json({ error: 'AI returned empty image generation' });
        }
    } catch (err) {
        console.error("Manual image generation failed:", err);
        res.status(500).json({ error: 'Failed to generate image' });
    }
});

module.exports = router;


const crypto = require('crypto');

const { readRecipes, saveRecipes } = require('./storage');
const validateRecipe = require('./validate');
const { readJsonBody, sendJson, sendError } = require('./utils');

// GET
async function getRecipes(req, res) {
    const recipes = await readRecipes();

    const url = new URL(req.url, 'http://localhost');
    const difficulty = url.searchParams.get('difficulty');

    let result = recipes;

    if (difficulty) {
        result = recipes.filter(
            recipe => recipe.difficulty.toLowerCase() === difficulty.toLowerCase()
        );
    }

    sendJson(res, 200, {
        count: result.length,
        data: result
    });
}

async function getRecipe(req, res, id) {
    const recipes = await readRecipes();

    const recipe = recipes.find(recipe => recipe.id === id);

    if (!recipe) {
        return sendError(res, 404, 'Recipe not found');
    }

    sendJson(res, 200, { data: recipe });
}

// POST
async function createRecipe(req, res) {
    const data = await readJsonBody(req);

    const errors = validateRecipe(data);

    if (errors.length > 0) {
        return sendError(res, 400, 'Validation failed', errors);
    }

    const recipes = await readRecipes();

    const now = new Date().toISOString();

    const newRecipe = {
        id: crypto.randomUUID(),
        name: data.name,
        cuisine: data.cuisine,
        difficulty: data.difficulty,
        cookingTime: data.cookingTime,
        createdAt: now,
        updatedAt: now
    };

    recipes.push(newRecipe);

    await saveRecipes(recipes);

    sendJson(res, 201, { data: newRecipe }, {
        Location: `/api/recipes/${newRecipe.id}`
    });
}

// PUT
async function replaceRecipe(req, res, id) {
    const recipes = await readRecipes();

    const index = recipes.findIndex(recipe => recipe.id === id);

    if (index === -1) {
        return sendError(res, 404, 'Recipe not found');
    }

    const data = await readJsonBody(req);

    const errors = validateRecipe(data);

    if (errors.length > 0) {
        return sendError(res, 400, 'Validation failed', errors);
    }

    const updatedRecipe = {
        id: recipes[index].id,
        name: data.name,
        cuisine: data.cuisine,
        difficulty: data.difficulty,
        cookingTime: data.cookingTime,
        createdAt: recipes[index].createdAt,
        updatedAt: new Date().toISOString()
    };

    recipes[index] = updatedRecipe;

    await saveRecipes(recipes);

    sendJson(res, 200, { data: updatedRecipe });
}

// PATCH 
async function updateRecipe(req, res, id) {
    const recipes = await readRecipes();

    const index = recipes.findIndex(recipe => recipe.id === id);

    if (index === -1) {
        return sendError(res, 404, 'Recipe not found');
    }

    const data = await readJsonBody(req);

    const errors = validateRecipe(data, true);

    if (errors.length > 0) {
        return sendError(res, 400, 'Validation failed', errors);
    }

    const updatedRecipe = {
        ...recipes[index],
        ...data,
        updatedAt: new Date().toISOString()
    };

    recipes[index] = updatedRecipe;

    await saveRecipes(recipes);

    sendJson(res, 200, { data: updatedRecipe });
}

// DELETE
async function deleteRecipe(req, res, id) {
    const recipes = await readRecipes();

    const index = recipes.findIndex(recipe => recipe.id === id);

    if (index === -1) {
        return sendError(res, 404, 'Recipe not found');
    }

    recipes.splice(index, 1);

    await saveRecipes(recipes);

    res.writeHead(204);
    res.end();
}

module.exports = {
    getRecipes,
    getRecipe,
    createRecipe,
    replaceRecipe,
    updateRecipe,
    deleteRecipe
};

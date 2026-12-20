
const fs = require('fs/promises');
const path = require('path');

const filePath = path.join(__dirname, '..', 'data', 'recipes.json');

async function readRecipes() {
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data);
}

async function saveRecipes(recipes) {
    const data = JSON.stringify(recipes, null, 2);
    await fs.writeFile(filePath, data);
}

module.exports = {
    readRecipes,
    saveRecipes
};

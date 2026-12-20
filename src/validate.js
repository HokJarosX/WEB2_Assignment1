
function validateRecipe(data, isPartial = false) {
    const errors = [];

    const requiredFields = [
        'name',
        'cuisine',
        'difficulty',
        'cookingTime'
    ];

    for (const field of requiredFields) {
        if (!isPartial && data[field] === undefined) {
            errors.push(`${field} is required`);
        }
    }

    if (data.name !== undefined &&
        (typeof data.name !== 'string' || data.name.trim() === '')) {
        errors.push('name must be a non-empty string');
    }

    if (data.cuisine !== undefined &&
        (typeof data.cuisine !== 'string' || data.cuisine.trim() === '')) {
        errors.push('cuisine must be a non-empty string');
    }

    if (data.difficulty !== undefined &&
        !['easy', 'medium', 'hard'].includes(data.difficulty)) {
        errors.push('difficulty must be easy, medium or hard');
    }

    if (data.cookingTime !== undefined &&
        (!Number.isInteger(data.cookingTime) || data.cookingTime <= 0)) {
        errors.push('cookingTime must be a positive integer');
    }

    const allowedFields = ['name', 'cuisine', 'difficulty', 'cookingTime'];

    for (const field of Object.keys(data)) {
        if (!allowedFields.includes(field)) {
            errors.push(`${field} is not allowed`);
        }
    }

    return errors;
}

module.exports = validateRecipe;

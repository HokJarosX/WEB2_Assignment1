
const {
    getRecipes,
    getRecipe,
    createRecipe,
    replaceRecipe,
    updateRecipe,
    deleteRecipe
} = require('./handlers');

const { sendError, sendJson } = require('./utils');

async function router(req, res) {
    const url = new URL(req.url, 'http://localhost');
    const path = url.pathname;
    const method = req.method;

    // Main page
    if (path === '/' && method === 'GET') {
        return sendJson(res, 200, {
            name: 'Yaroslav Samonov',
            group: 'SE-2530',
            variant: 3,
            resource: 'Recipes',
            endpoints: [
                'GET /api/recipes',
                'GET /api/recipes/:id',
                'POST /api/recipes',
                'PUT /api/recipes/:id',
                'PATCH /api/recipes/:id',
                'DELETE /api/recipes/:id'
            ]
        });
    }

    // Recipes collection
    if (path === '/api/recipes') {
        if (method === 'GET') return getRecipes(req, res);
        if (method === 'POST') return createRecipe(req, res);

        res.setHeader('Allow', 'GET, POST');
        return sendError(res, 405, 'Method not allowed');
    }

    // Recipe by ID
    const match = path.match(/^\/api\/recipes\/([^/]+)$/);

    if (match) {
        const id = match[1];

        if (method === 'GET') return getRecipe(req, res, id);
        if (method === 'PUT') return replaceRecipe(req, res, id);
        if (method === 'PATCH') return updateRecipe(req, res, id);
        if (method === 'DELETE') return deleteRecipe(req, res, id);

        res.setHeader('Allow', 'GET, PUT, PATCH, DELETE');
        return sendError(res, 405, 'Method not allowed');
    }

    return sendError(res, 404, 'Route not found');
}

module.exports = router;

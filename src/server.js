const http = require('http');

const server = http.createServer((req, res) => {

    if (req.method === 'GET' && req.url === '/') {
        res.end('Welcome to Recipes API!');
    }

    else if (req.method === 'GET' && req.url === '/api/recipes') {
        res.end('Here are all recipes!');
    }

    else {
        res.end('Route not found!');
    }

});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
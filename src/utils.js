
function readJsonBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            try {
                const data = JSON.parse(body);

                if (data === null || typeof data !== 'object' || Array.isArray(data)) {
                    reject(new Error('Body must be a JSON object'));
                    return;
                }

                resolve(data);
            } catch {
                reject(new Error('Invalid JSON'));
            }
        });

        req.on('error', reject);
    });
}

function sendJson(res, status, data, headers = {}) {
    res.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        ...headers
    });

    res.end(JSON.stringify(data));
}

function sendError(res, status, message, details) {
    const error = { status, message };

    if (details) {
        error.details = details;
    }

    sendJson(res, status, { error });
}

module.exports = {
    readJsonBody,
    sendJson,
    sendError
};

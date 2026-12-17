const http = require("http");
const url = require("url");
const fs = require("fs");
const path = require("path");

const PORT = 3000;

const filesFolder = path.join(__dirname, "files");


// ==========================================
// HELPER FUNCTION - SEND JSON RESPONSE
// ==========================================

function sendResponse(res, statusCode, data) {

    res.writeHead(statusCode, {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*"
    });

    res.end(JSON.stringify(data));
}


// ==========================================
// CREATE SERVER
// ==========================================

const server = http.createServer((req, res) => {

    const parsedUrl = url.parse(req.url, true);

    const pathname = parsedUrl.pathname;
    const method = req.method;


    // ==========================================
    // CORS
    // ==========================================

    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");


    // Handle browser preflight request
    if (method === "OPTIONS") {
        res.writeHead(204);
        res.end();
        return;
    }


    // ==========================================
    // WRITE API
    // POST /api/write
    // ==========================================

    if (method === "POST" && pathname === "/api/write") {

        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {

            const data = JSON.parse(body);

            const filename = data.filename;
            const content = data.content;

            const filePath = path.join(filesFolder, filename);

            fs.writeFile(filePath, content, (err) => {

                if (err) {

                    sendResponse(res, 500, {
                        message: "Error writing file"
                    });

                    return;
                }

                sendResponse(res, 200, {
                    message: "File written successfully"
                });

            });

        });

        return;
    }


    // ==========================================
    // READ API
    // GET /api/read?filename=abc.txt
    // ==========================================

    if (method === "GET" && pathname === "/api/read") {

        const filename = parsedUrl.query.filename;

        const filePath = path.join(filesFolder, filename);

        fs.readFile(filePath, "utf8", (err, data) => {

            if (err) {

                sendResponse(res, 404, {
                    message: "File not found"
                });

                return;
            }

            sendResponse(res, 200, {
                filename: filename,
                content: data
            });

        });

        return;
    }


    // ==========================================
    // APPEND API
    // POST /api/append
    // ==========================================

    if (method === "POST" && pathname === "/api/append") {

        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {

            const data = JSON.parse(body);

            const filename = data.filename;
            const content = data.content;

            const filePath = path.join(filesFolder, filename);

            fs.appendFile(filePath, content, (err) => {

                if (err) {

                    sendResponse(res, 404, {
                        message: "File not found"
                    });

                    return;
                }

                sendResponse(res, 200, {
                    message: "Content appended successfully"
                });

            });

        });

        return;
    }


    // ==========================================
    // DELETE API
    // DELETE /api/delete?filename=abc.txt
    // ==========================================

    if (method === "DELETE" && pathname === "/api/delete") {

        const filename = parsedUrl.query.filename;

        const filePath = path.join(filesFolder, filename);

        fs.unlink(filePath, (err) => {

            if (err) {

                sendResponse(res, 404, {
                    message: "File not found"
                });

                return;
            }

            sendResponse(res, 200, {
                message: "File deleted successfully"
            });

        });

        return;
    }


        // ROUTE NOT FOUND
    

    sendResponse(res, 404, {
        message: "Route not found"
    });

});



// START SERVER


server.listen(PORT, () => {

    console.log(`Server running at http://localhost:${PORT}`);

});
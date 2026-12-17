const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {

    const urlPath = new URL(
        req.url,
        `http://${req.headers.host}`
    );

    const pathName = urlPath.pathname;

    const fileName = urlPath.searchParams.get("fname");
    const content = urlPath.searchParams.get("content");

    const fileDir = path.join(__dirname, "files");

    // ---------------- WRITE ----------------

    if (pathName === "/write" && req.method === "POST") {

        if (!fileName || !content) {
            res.writeHead(400);
            res.end("Filename and content are required");
            return;
        }

        const filePath = path.join(fileDir, fileName);

        if (fs.existsSync(filePath)) {
            res.writeHead(409);
            res.end("File already exists");
            return;
        }

        fs.writeFile(filePath, content, "utf8", (error) => {

            if (error) {
                res.writeHead(500);
                res.end("Unable to write file");
                return;
            }

            res.writeHead(201);
            res.end("File created successfully");
        });

        return;
    }


    // ---------------- READ ----------------

    if (pathName === "/read" && req.method === "GET") {

        if (!fileName) {
            res.writeHead(400);
            res.end("Filename is required");
            return;
        }

        const filePath = path.join(fileDir, fileName);

        fs.readFile(filePath, "utf8", (error, data) => {

            if (error) {
                res.writeHead(404, {
                    "content-type": "application/json"
                });

                res.end(JSON.stringify({
                    error: "File not found"
                }));

                return;
            }

            res.writeHead(200, {
                "content-type": "text/html"
            });

            res.end("<pre>" + data + "</pre>");
        });

        return;
    }


    // ---------------- APPEND / UPDATE ----------------

    if (pathName === "/append" && req.method === "PUT") {

        if (!fileName || !content) {
            res.writeHead(400);
            res.end("Filename and content are required");
            return;
        }

        const filePath = path.join(fileDir, fileName);

        if (!fs.existsSync(filePath)) {
            res.writeHead(404);
            res.end("File not found");
            return;
        }

        fs.appendFile(filePath, content, "utf8", (error) => {

            if (error) {
                res.writeHead(500);
                res.end("Unable to update file");
                return;
            }

            res.writeHead(200);
            res.end("File updated successfully");
        });

        return;
    }


    // ---------------- DELETE ----------------

    if (pathName === "/delete" && req.method === "DELETE") {

        if (!fileName) {
            res.writeHead(400);
            res.end("Filename is required");
            return;
        }

        const filePath = path.join(fileDir, fileName);

        if (!fs.existsSync(filePath)) {
            res.writeHead(404);
            res.end("File not found");
            return;
        }

        fs.unlink(filePath, (error) => {

            if (error) {
                res.writeHead(500);
                res.end("Unable to delete file");
                return;
            }

            res.writeHead(200);
            res.end("File deleted successfully");
        });

        return;
    }


    // ---------------- INVALID ROUTE ----------------

    res.writeHead(404);
    res.end("Route not found");
});


server.listen(3000, (error) => {

    if (error) {
        console.log(error);
        return;
    }

    console.log(
        "Running on http://127.0.0.1:3000"
    );
});
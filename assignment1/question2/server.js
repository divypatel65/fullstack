const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {

    let fileName  = "." + req.url ;

    if (req.url === "/") {
        fileName = "./index.html";   // Removes '/'
    }

    fs.readFile(fileName, (err, data) => {
        if (err) {
            res.writeHead(404, { "Content-Type": "text/plain" });
            res.end("File Not Found");
        } else {
            res.writeHead(200);
            res.end(data);
        }
    });

});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
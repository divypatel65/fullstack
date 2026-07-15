const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

function createGzip(inputFile, outputFile) {
    const gzip = zlib.createGzip();

    const source = fs.createReadStream(inputFile);
    const destination = fs.createWriteStream(outputFile);

    source.on("error", (err) => {
        console.error("Read Error:", err.message);
    });

    destination.on("error", (err) => {
        console.error("Write Error:", err.message);
    });

    destination.on("finish", () => {
        console.log("GZIP file created successfully.");
    });

    source.pipe(gzip).pipe(destination);
}

const input = path.join(__dirname, "sample.txt");
const output = path.join(__dirname, "sample.txt.gz");

createGzip(input, output);
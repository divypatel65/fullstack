const fs = require("fs");
const zlib = require("zlib");

const input = fs.createReadStream("sample.txt.gz");
const output = fs.createWriteStream("sample.txt");

input
  .pipe(zlib.createGunzip())
  .pipe(output)
  .on("finish", () => {
    console.log("File extracted successfully!");
  });
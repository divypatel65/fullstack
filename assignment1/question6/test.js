// Import required modules
const fs = require("fs");
const util = require("util");

// Promisify fs.unlink
const unlinkAsync = util.promisify(fs.unlink);

// Call the promisified function
async function deleteFile() {
    try {
        await unlinkAsync("sample.txt"); // Replace with your file name
        console.log("File deleted successfully.");
    } catch (err) {
        console.error("Error deleting file:", err.message);
    }
}

deleteFile();
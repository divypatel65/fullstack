// Using global objects

console.log("Current Directory:", __dirname);
console.log("Current File:", __filename);

// Reading command line arguments
console.log("\nCommand Line Arguments:");

process.argv.forEach((value, index) => {
    console.log(index + " : " + value);
});

// Using global function
setTimeout(() => {
    console.log("\nThis message is displayed after 2 seconds.");
}, 2000);
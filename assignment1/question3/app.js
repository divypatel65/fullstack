const readline = require("readline");
const DomainChatbot = require("./chatbot");

const bot = new DomainChatbot();

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("=== University Domain Chatbot ===");
console.log("Type 'exit' to quit.");

function askQuestion() {
    rl.question("You: ", (input) => {
        if (input.toLowerCase() === "exit") {
            console.log("Bot: Thank you! Goodbye.");
            rl.close();
            return;
        }

        console.log("Bot:", bot.getResponse(input));
        askQuestion();
    });
}

askQuestion();
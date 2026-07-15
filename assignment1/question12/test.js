// Task 1
function task1() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Task 1: Data Collected");
            resolve("Data");
        }, 1000);
    });
}

// Task 2 (depends on Task 1)
function task2(data) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Task 2: Processing " + data);
            resolve("Processed Data");
        }, 1000);
    });
}

// Task 3 (depends on Task 2)
function task3(result) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Task 3: Saving " + result);
            resolve("All Tasks Completed Successfully");
        }, 1000);
    });
}

// Chained Promises
task1()
    .then(task2)
    .then(task3)
    .then((message) => {
        console.log(message);
    })
    .catch((error) => {
        console.log("Error:", error);
    });
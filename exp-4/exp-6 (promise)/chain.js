function task1() {
    return new Promise((resolve) => {
        console.log("Task 1 started");
        resolve("Task 1 done");
    });
}

function task2(prevMsg) {
    return new Promise((resolve) => {
        console.log(prevMsg);
        console.log("Task 2 started");
        resolve("Task 2 done");
    });
}

function task3(prevMsg) {
    return new Promise((resolve) => {
        console.log(prevMsg);
        console.log("Task 3 started");
        resolve("Task 3 done");
    });
}

task1()
    .then(task2)
    .then(task3)
    .then((finalMsg) => {
        console.log(finalMsg);
        console.log("All tasks completed with chaining");
    });

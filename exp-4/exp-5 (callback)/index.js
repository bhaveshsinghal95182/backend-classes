function firstTask(callback) {
    console.log("Starting first task...");
    callback();
}

function secondTask() {
    console.log("Second task done.");
}

firstTask(secondTask);

function waitAndLog(message, delay) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(message);
            resolve();
        }, delay);
    });
}

async function runTasks() {
    console.log("Starting async/await sequence...");

    await waitAndLog("Task 1 done", 1000);
    await waitAndLog("Task 2 done", 1000);
    await waitAndLog("Task 3 done", 1000);

    console.log("All tasks completed using async/await");
}

runTasks();

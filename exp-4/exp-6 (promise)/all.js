function task(name, delay) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`${name} done`);
            resolve(name);
        }, delay);
    });
}

Promise.all([
    task("Task A", 1000),
    task("Task B", 2000),
    task("Task C", 1500)
]).then((results) => {
    console.log("All tasks completed:");
    console.log(results); // ["Task A", "Task B", "Task C"]
});


function quickTask(name, delay) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`${name} finished first`);
            resolve(name);
        }, delay);
    });
}

Promise.race([
    quickTask("Task X", 1000),
    quickTask("Task Y", 500),
    quickTask("Task Z", 1500)
]).then((winner) => {
    console.log(`Winner is: ${winner}`);
});

function doTask1() {
  return new Promise((resolve, reject) => {
    console.log("Doing Task 1");
    resolve("Task 1 done");
  });
}

doTask1().then((results) => {
  console.log(results);
});

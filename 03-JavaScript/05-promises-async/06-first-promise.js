const loadData = new Promise((resolve, reject) => {
  console.log("Loading...");

  setTimeout(() => {
    resolve("Data loaded successfully!");
    
    resolve("Data loaded");
  }, 2000);
});

loadData.then((message) => {
  console.log(message);
});

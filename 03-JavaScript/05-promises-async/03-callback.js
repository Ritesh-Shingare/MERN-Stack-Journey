const processUser = (name, callback) => {
   console.log("Processing user...");
   callback(name);
    };


processUser("Ritesh", (name) => {
    console.log("Welcome", name);
});

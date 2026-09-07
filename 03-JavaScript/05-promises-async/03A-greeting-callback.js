const greetUser = (name, callback) => {
    console.log("Hello User");
    callback(name);
};

greetUser("Ritz", (name) => {
    console.log("Welcome", name);
});
const login = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Login Successful");
    }, 1000);
}) ;

login.then((message) => {
    console.log(message);
})
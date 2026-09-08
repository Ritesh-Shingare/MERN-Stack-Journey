const passwordCorrect = false;

const login = new Promise((resolve, reject) => {

    if (passwordCorrect) {
        setTimeout(() => {
            resolve("Password is correct");
        }, 0);
        
    } else {
        setTimeout(() => {
            reject("Password is incorrect");
        }, 1000);
        
    }
});

login
    .then((message) => {
        console.log(message);
    })
    .catch((error) =>{
        console.log(error);
    }
    
    );
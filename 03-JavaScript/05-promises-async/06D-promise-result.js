const marks = 40;

const result = new Promise((resolve, reject) => {
   if (marks >= 40) {
    resolve("Pass");
   } else {
    reject("Fail");
   }
 });

 result
    .then((message) => {
        console.log(message);
    })
    .catch((error) => {
        console.log(error);
    });
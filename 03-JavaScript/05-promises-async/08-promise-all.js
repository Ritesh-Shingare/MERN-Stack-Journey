const userProfile = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("User Data loaded");
    }, 1000);
});

const coursesPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Courses loaded");
    }, 2000);
});

const profilePromise = new Promise((resolve, reject) => {
     setTimeout(() => {
        resolve("Profile loaded");
     }, 1500);
});

Promise.all([
    userProfile,
    coursesPromise,
    profilePromise
])
    .then((results) => {
        console.log(results);
        console.log("User:", results[0]);
        console.log("Courses:", results[1]);
        console.log("Profile:", results[2]);
    })
    
    
    .catch((error) => {
        console.log(error);
    });
    
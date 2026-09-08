 const user = {
    name: "Ritesh",
    course: "MERN",
    experience: "Beginner"
};

const getUser = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve(user);
    }, 1000);
});


getUser
    .then((user) => {
        console.log("Name:", user.name);
        console.log("Course:", user.course)
        console.log("Experience:", user.experience);
    })
    .catch((error) => {
        console.log(error);
    });
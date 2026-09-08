const getUser = () => {
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            resolve("Ritesh");
        }, 1000);

    });
};

const getCourses = (name) => {
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            resolve(["MERN", "React"]);
        }, 1000);

    });
};

const getCourseDetails = (course) => {
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            resolve({
                name: course,
                duration: "6 months"
            });
        }, 1000);

    });
};

getUser()
    .then((name) => {
        console.log("User:", name);
        return getCourses(name);
    })
    .then((courses) => {
        console.log("Courses:", courses);
        return getCourseDetails(courses[0]);
    })
    .then((details) => {
        console.log("Course:", details.name);
        console.log("Duration:", details.duration);
    })
    .catch((error) => {
        console.log("Error:", error);
    });
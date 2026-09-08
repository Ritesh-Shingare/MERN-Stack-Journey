const getUser = (callback) => {
    console.log("Getting user...");

    setTimeout(() => {
        callback("Ritesh");
    }, 1000);
};

const getCourses = (name, callback) => {
    console.log("Getting Courses...");

    setTimeout(() => {
        callback(["MERN", "React"]);
    }, 1000);
};

const getCourseDetails = (course, callback) => {
    console.log("Getting Course Details...");
    setTimeout(() => {
        callback({
            name: course,
            duration: "6 months",
        });
    }, 1000);
};

getUser((name) => {
    console.log("User:", name);

    getCourses(name, (courses) => {
        console.log("Courses:", courses);

    getCourseDetails(courses[0], (details) => {
        console.log("Course:", details.name);
        console.log("Duration:", details.duration);
    });

    });

});

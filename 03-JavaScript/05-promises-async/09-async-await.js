const getData = () => {
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            resolve("Data loaded successfully!");
        }, 2000);
    });
};

const displayData = async () => {
    console.log("Loading...");
    const data = await getData();
    console.log(data);
};

displayData();
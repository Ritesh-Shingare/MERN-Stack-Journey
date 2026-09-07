const calculateSquare = (number, callback) => {
    const result = number * number ;
    callback(result);
};

calculateSquare(8, (result) => {
    console.log("Square:", result);
});
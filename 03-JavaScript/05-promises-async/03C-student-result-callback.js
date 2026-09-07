const checkResult = (name, marks, callback) => {
    callback(name, marks);
};
checkResult("Ritz", 95, (name, marks) => {
    console.log(name,"scored", marks, "marks")
});
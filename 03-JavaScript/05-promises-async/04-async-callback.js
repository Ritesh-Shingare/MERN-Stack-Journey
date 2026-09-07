const getUserData = (callback) => {
  console.log("Fetching user...");

  setTimeout(() => {
    callback("Ritesh");
  }, 2000);
};

getUserData((name) => {
  console.log("User:", name);
});

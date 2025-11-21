const User = require("./userModel");

const isMockTest = process.env.USE_MOCK === "true";

async function getUserById(id) {
  if (isMockTest) {
    console.log("Mock mode: Skipping real Mongo");
    return null;  // or dummy data
  }

  return User.findById(id);
}

module.exports = { getUserById };

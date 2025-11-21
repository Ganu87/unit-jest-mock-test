const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    firstName: {
        type: String
    },
    lastName: {
        type: String
    }
}, {
    collection: "User"  
});

module.exports = mongoose.model("User", userSchema);
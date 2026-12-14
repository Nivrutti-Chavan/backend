
const mongoose = require('mongoose');

// User Schema
const userSchema = mongoose.Schema({
    name: String,
    email: String,
    image: String
});

// User Model
const userModel = mongoose.model("user", userSchema);

// Export Model
module.exports = userModel;

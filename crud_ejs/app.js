
const express = require('express');
const app = express();
const mongoose = require('mongoose');

const user_model = require('./models/user');

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// EJS setup
app.set("view engine", "ejs");

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/mongopractice")
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log(err));


// Home route
app.get("/", (req, res) => {
    res.render("index");
});


// Create User
app.post("/create", async (req, res) => {
    const { name, email, image } = req.body;

    await user_model.create({
        name,
        email,
        image
    });

    res.redirect("/read");
});


// Read Users
app.get("/read", async (req, res) => {
    const users = await user_model.find();

    res.render("read", { users });
});


// Edit User
app.get("/edit/:id", async (req, res) => {
    const user = await user_model.findById(req.params.id);

    res.render("edit", { user });
});


// Update User
app.post("/update/:id", async (req, res) => {
    const { name, email, image } = req.body;

    await user_model.findByIdAndUpdate(
        req.params.id,
        { name, email, image }
    );

    res.redirect("/read");
});


// Delete User
app.post("/delete/:id", async (req, res) => {
    await user_model.findByIdAndDelete(req.params.id);

    res.redirect("/read");
});


// Start Server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});

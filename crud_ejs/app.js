
const express = require('express');
const path = require('path');
const app = express();
const userModel = require('./models/user');

const mongoose = require('mongoose');

mongoose.connect("mongodb://127.0.0.1:27017/crudapp")
    .then(() => {
        console.log("MongoDB Connected");
    })
    .catch((err) => {
        console.log("MongoDB Connection Error:", err);
    });


// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.set("view engine", "ejs");

// Home page - Create User
app.get('/', (req, res) => {
    res.render("index");
});

// READ - Fetch all users
app.get('/read', async (req, res) => {
    let users = await userModel.find();
    res.render("read", { users });
});

// CREATE - Add new user
app.post('/create', async (req, res) => {
    let { name, email, image } = req.body;

    await userModel.create({
        name,
        email,
        image
    });

    res.redirect("/read");
});

// DELETE - Delete user by ID
app.post('/delete/:id', async (req, res) => {
    await userModel.findByIdAndDelete(req.params.id);

    res.redirect("/read");
});

// Server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});

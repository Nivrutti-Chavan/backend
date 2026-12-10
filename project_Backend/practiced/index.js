const express = require('express');
const path = require('path');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');

app.get("/profile/:username", (req, res) => {
    res.send("hello " + req.params.username)
})


app.get("/profile/:username/:age", (req, res) => {
    res.send(`Hello,${req.params.username} of age ${req.params.age}`)

})

app.get('/', function (req, res) {
    res.render('index');
});

app.listen(3000, function () {
    console.log("It's running");
});


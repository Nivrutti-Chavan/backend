
const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');

app.set("view engine", "ejs");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

// Home page
app.get("/", (req, res) => {

    fs.readdir(path.join(__dirname, "files"), (err, files) => {

        if (err) {
            return res.status(500).send("Unable to read files");
        }

        res.render("index", { files: files });

    });

});

// Create task
app.post("/create", (req, res) => {

    const title = req.body.title;
    const details = req.body.details;

    if (!title || !details) {
        return res.status(400).send("Please enter title and details");
    }

    const filename = title.split(' ').join('') + ".txt";

    fs.writeFile(
        path.join(__dirname, "files", filename),
        details,
        (err) => {

            if (err) {
                return res.status(500).send("Error creating task");
            }

            res.redirect("/");
        }
    );

});

// Read task
app.get("/files/:filename", (req, res) => {

    fs.readFile(
        path.join(__dirname, "files", req.params.filename),
        "utf-8",
        (err, data) => {

            if (err) {
                return res.status(404).send("File not found");
            }

            res.send(data);
        }
    );

});

// Start server
app.listen(3000, () => {
    console.log("running ...");
});

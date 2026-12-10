import express from 'express'
const app = express()

//middle ware
app.use((req, res, next) => {
    console.log("middle ware");
    next();
})


//route
app.get("/", (req, res) => {
    res.send("normal page")
})

app.get("/about", (req, res) => {
    res.send("this is a about page ")
})

app.get("/profile", (reeq, res, next) => {
    return next(new Error("not implemented"))

})

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
});

app.listen(3000);


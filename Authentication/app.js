const express = require('express')
const app = express()

const bcrypt = require('bcrypt');

const jwt = require('jsonwebtoken')
const cookie = require('cookie-parser')
const cookieParser = require('cookie-parser')
app.use(cookieParser())

app.get("/", (req, res) => {
    let token = jwt.sign({ email: 'nivrutti@gmail.com' }, 'secret')
    res.cookie("token", token)
    console.log(token)
    res.send("Welcome...")
})

app.get("/read", (req, res) => {
    let data = jwt.verify(req.cookies.token,'secret')
    console.log(data)    
})

app.listen(3000, () => {
    console.log("runniingg...")
})
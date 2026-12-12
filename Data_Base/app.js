const express = require('express')
const app = express();

const user_module = require("./User_Model")

app.get("/", (req, res) => {
    res.send("helloow")
})

app.get("/create", async (req, res) => {
    created_user = await user_module.create({
        name: "Niv",
        username: "Niv_123",
        email: "Niv1718@gmail.com"
    })

    res.send(created_user)
})


app.get("/read", async (req, res) => {
    let read = await user_module.find({name:"Niv"})
    res.send(read)

})

app.get("/update", async (req, res) => {
    //usermodule.findoneandupdate(find_one,update,{new:true})
    updated_user = await user_module.findOneAndUpdate({ name: "Niv" }, { username: "_Niv_2007" }, { new: true })

    res.send(updated_user)
})


app.get("/delete",async (req, res) => {
    let delete_user = await user_module.findOneAndDelete({name : "niv"})
    res.send(delete_user)
})


app.listen(3000, () => {
    console.log("runniiinngg ....");
})
const express = require('express')
const mongoose = require('mongoose')
const bcrypt = require ("bcrypt")
const app = express()
const dotrnv = require("dotenv")
dotrnv.config()
const userpath = require("./routes/users")
const cors = require("cors")
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: "http://localhost:5174", // autorise uniquement ton frontend
    // methods: ["GET", "POST", "PUT", "DELETE"],
    // credentials: true
}))
//connect the data base 
mongoose.connect(process.env.MONGOdbURL).then(()=>{
    console.log("connect to db...")
}).catch((err)=>{
    console.log(err)
})
app.use("/",userpath)
//lancer le serveur
app.listen(process.env.PORT,()=>{
    console.log("http://localhost:3001/")
})
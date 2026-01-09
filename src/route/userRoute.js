const express=require("express")
const { addUser, getUser, updateUser, deleteUser } = require("../controller/userController")

const userRoute=express.Router()

userRoute.post("/addUser",addUser)
userRoute.get("/getUser",getUser)
userRoute.put("/updateUser/:_id",updateUser)
userRoute.delete("/deleteUser/:_id", deleteUser)


module.exports=userRoute
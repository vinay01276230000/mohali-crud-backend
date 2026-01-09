const mongoose=require("mongoose")
const collection = require("../config/collection")
require("../config/db")

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is Required"]
    },
    email:{
        type:String,
        required:[true,"Email is Required"],
        unique:true
    },
    age:{
        type:String,
        required:[true,"Age is Required"]
    }
},{
    timestamps:true
})

const userModel=mongoose.model(collection.user,userSchema)

module.exports=userModel
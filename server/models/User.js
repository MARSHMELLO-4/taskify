//here we will create the user model first 

import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    fullName : {
        type : String,
        required : true,
    }, 
    email : {
        type : String,
        requried : true,
        unique : true,
    },
    password : {
        type : String,
        required : true,
    }
}, {timestamps : true})


export const User = mongoose.model('user', userSchema)


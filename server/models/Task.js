import mongoose, { Schema } from "mongoose";

const taskSchema = new mongoose.Schema({
    title : {
        type : String,
        required : true,
    },
    content : {
        type : String,
        required : true,
    },
    isCompleted : {
        type : Boolean,
        required : true,
    },
    createdBy: {
        type : Schema.Types.ObjectId,
        ref : 'user'
    }
}, {timestamps : true})


//now we have to create the schema 
export const Task = mongoose.model('task', taskSchema);
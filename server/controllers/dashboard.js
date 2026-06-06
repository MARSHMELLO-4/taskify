import { Task } from "../models/Task.js";
import jwt from "jsonwebtoken";
import { User } from "../models/User.js";
const secretKey = "YOUR_SECRET_KEY";

export const handleGetTasks = async (req, res) => {
  //now we have to get the
  //frist we have to get the user id frm it and then get all the blogs made by it
  //first we have to get the mail
  try {
    const token = req.cookies.token;
    const decoded = await jwt.verify(token, secretKey);
    const email = decoded.email;
    console.log(` Decoded data : ${JSON.stringify(decoded)}`);
    //frst we have to get the user id
    const user = await User.findOne({ email });
    const tasks = await Task.find({ createdBy: user._id });
    return res.json(tasks);
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const handleCreateTasks = async (req, res) => {
  try {
    ////lets get the token first
    console.log(`req body : ${JSON.stringify(req.body)}`);
    const { title, content, isCompleted } = req.body;
    const token = req.cookies.token;
    //get the email fro it
    const decoded = jwt.verify(token, secretKey);
    //now get the email
    const email = decoded.email;
    //we have to get the id from the user also
    const user = await User.findOne({ email });
    const task = await Task.create({
      title: title,
      content: content,
      isCompleted: isCompleted,
      createdBy: user._id,
    });
    //now we have to make the post
    return res.status(201).json({ message: "task created successfully" });
  } catch (error) {
    console.log(error);
  }
};

export const handleUpdateTask = async (req, res) => {
  try {
    console.log("params :" ,req.params.taskId)

    const { title, content, isCompleted } = req.body;

    console.log(JSON.stringify(req.body));

    await Task.findByIdAndUpdate(req.params.taskId, req.body);

    return res.status(200).json({
      message: "Updated successfully",
    });
  } catch (err) {
    console.log(err);
  }

};

export const handleDeleteTask = async (req,res) => {
    //here we have to delete the task 
    await Task.findByIdAndDelete(req.params.taskId)
    return res.status(200).json({"message" : "deleted successfully"})
};

import { User } from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const secretKey = "<YOUR_SECRET_KEY>";

export const handleSignUp = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;
    console.log(req.body);

    //if input fields are not valid
    if (!email || !password) {
      return res.status(400).json({
        message: "Please Input email & password",
      });
    }

    // check if the user alreadt exist in the ddb
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    //hash the user password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    //now we will save the user
    const newUser = await User.create({
      fullName,
      email,
      password: hashedPassword,
    });

    //save
    newUser.save();

    return res.status(201).json({
      message: "user created successfully",
      newUser,
    });
  } catch (err) {
    console.log(err);
  }
};

export const handleSignIn = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(req.body);
    //first we have to get the user
    if (!email || !password) {
      return res.status(400).json({
        message: "Please enter email & password",
      });
    }

    //check if the email exist
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "User does not exist",
      });
    }

    //now we have to check the password
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res.status(401).json({
        message: "Invalid username & password",
      });
    }

    //now  we will generate  the jwt token
    const token = jwt.sign(
      {
        userId: user._id,
        email: user.email,
      },
      secretKey,
    );
    res.cookie("token", token, { httpOnly: true, sameSite: "lax" });
    //now we have to set this token in the users cookies and return it
    return res.status(200).json({
      message: "Login successful",
    });
  } catch (err) {
    console.log(err);
  }
};


export const handleLogout = async (req,res) => {
  try{
    return res.clearCookie('token').status(200).json({
      "message" : "logged out"
    })
  } catch(err){
    console.log(err)
  }
}

//a fucntion to verify the jwt token
export const verifyJwtToken = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        error: "Unauthorized",
      });
    }

    const decoded = await jwt.verify(token, secretKey);

    if (!decoded) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    next(); 
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Error Validating Token" });
  }
};

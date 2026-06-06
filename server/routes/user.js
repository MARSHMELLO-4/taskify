import { Router } from "express";
import { handleLogout, handleSignIn, handleSignUp } from "../controllers/user.js";


export const userRouter = Router();

userRouter.post('/signup', handleSignUp)
userRouter.post('/signin', handleSignIn)
userRouter.post('/logout', handleLogout)
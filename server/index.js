import express from "express";
import connectToMongo from "./mongoose/connection.js";
import { userRouter } from "./routes/user.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import verify from "jsonwebtoken/verify.js";
import { verifyJwtToken } from "./controllers/user.js";
import { dashboardRoute } from "./routes/dashboard.js";
//define port
const PORT = 8000;
//connect to mongo
connectToMongo(); //connection setup

//define the app
const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

//now we will make the use of the routes
app.get("/", (req, res) => {
  res.json({
    message: "server is live",
  });
});

app.use("/user", userRouter);
app.use("/dashboard", verifyJwtToken, dashboardRoute)

app.listen(PORT, () => {
  console.log(`server started at ${PORT}`);
});

import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import connectDB from "../config/db.js";
import employeeRoute from "../routes/employeeRoute.js";

//app config
const app = express();

//middleware
app.use(cors());
app.use(express.json());
app.use(bodyParser.json())

//db connection
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error("DB connection failed:", err);
    res.status(500).json({ success: false, error: "Database connection failed" });
  }
});

//api endpoints
app.use("/api/employees",employeeRoute)

app.get("/",(req,res)=>{
    res.send("Hellow I am Server");
})

/*app.listen(process.env.PORT,()=>{
    console.log(`Server is running on port at ${process.env.PORT}`);
})*/

export default app;
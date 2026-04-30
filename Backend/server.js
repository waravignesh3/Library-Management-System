import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bookroutes from "./routes/bookRoutes.js";
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/books", bookroutes);
mongoose.connect(process.env.MONGO_URI, )
.then(()=>console.log("database connected"))
.catch((err)=>console.log(err));
app.listen(5000, () => {
    console.log("Server is running on port 5000");
});

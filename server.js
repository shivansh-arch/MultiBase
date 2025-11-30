import express from "express";
import dotenv from 'dotenv';
dotenv.config();
import {connectDB} from "./src/config/db.js"
connectDB();

import cors from "cors";
app.use(cors());

const app=express();

app.use(express.json())

app.get("/ping",(req,res)=>{
    res.send("pong");
})


app.listen(3000,(req,res)=>
{
    console.log("server is running on port 3000");
})

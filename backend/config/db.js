import mongoose from "mongoose";

export const connectDB=async()=>{
    await mongoose.connect('mongodb+srv://Chitranjan169:Chitranjan86@cluster0.lb6jgkz.mongodb.net/food-del')
    .then(()=>console.log("Db connected"))
}
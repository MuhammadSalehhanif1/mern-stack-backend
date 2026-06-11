// require('dotenv').config({path:'./env'})
import connectDB from "./db/index.js";
import dotenv from "dotenv"
import { app } from "./app.js";


dotenv.config({
    path:'./env'
})

connectDB()
.then(()=>{
    app.listen(process.env.PORT || 8000),()=>{
        console.log(" server is running in port :--"+process.env.PORT);
        
    }
})
.catch((err)=>{
    console.log("Mongo db connection failed",err);
    

})



/*
import express from "express"
const app = express()

(async ()=>{
    try {
        await mongoose.connect(`${process.env.MONGODB_URL}/${DB_name}`)
        app.on("error",(error)=>{
            console.log("err",error);
            throw error
            
        })
        app.listen(process.env.PORT,()=>{
            console.log(`server running in port : ${process.env.PORT}`);
            
        })
        
    } catch (error) {
        console.error(error,"error")
        throw error
    }

})()
*/
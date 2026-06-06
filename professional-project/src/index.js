// require('dotenv').config({path:'./env'})
import connectDB from "./db/index.js";
import dotenv from "dotenv"


dotenv.config({
    path:'./env'
})

connectDB()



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
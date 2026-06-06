import mongoose from "mongoose"
import { DB_name } from "../constants.js"

const connectDB=async()=>{
    try {
        const connectionInstance=await mongoose.connect(`${process.env.MONGODB_URL}/${DB_name}`)
        console.log(`\n Mongo DB connected  :: DB HOST
             ${ connectionInstance.connection.host}`);
        
    } catch (error) {
        console.log("MONGO dB connection Failed  ");
        process.exit(1)
        
    }
}
export default connectDB
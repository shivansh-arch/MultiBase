import mongoose  from "mongoose";
export const  connectDB=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

        console.log("Mongodb connected succesfully");
    }
    catch(error){
        console.error("MongoDb failed to connect");
        console.error(error.message); 
        process.exit(1);
    }
}
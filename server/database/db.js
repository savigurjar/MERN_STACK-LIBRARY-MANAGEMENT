import mongoose from "mongoose";

const connectDB = () => {
    mongoose.connect(process.env.MONGO_URI, {
        dbName: "MERN STACK LIBRARY MANAGEMENT"
    }).then(() => {
        console.log("connected to database");
    }).catch((err) => {
        console.log("Error ",err);
    })
};

export default connectDB;
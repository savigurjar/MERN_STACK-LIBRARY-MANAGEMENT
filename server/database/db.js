// ================== database/db.js ==================
import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            dbName: 'mern_library_management'
        });
        console.log('MongoDB connected');
    } catch (err) {
        console.log('DB Error:', err);
    }
};

export default connectDB;
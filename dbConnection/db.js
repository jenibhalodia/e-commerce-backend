const mongoose = require('mongoose');

const connectDB = async () =>{
    try {
        await mongoose.connect(process.env.MONO_URI || 3000)
        console.log("Connected to MongoDB Atlas");
    } catch (error) {
        console.log("MongoDB connection error:", error.message);
        process.exit(1);
    }
}
module.exports = connectDB;
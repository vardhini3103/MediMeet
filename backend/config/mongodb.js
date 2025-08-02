import mongoose from "mongoose";

const connectDB = async () => {
    mongoose.connection.on('connected', () => console.log("Database Connected"));
    mongoose.connection.on('error', (err) => console.error("Connection Error:", err));

    await mongoose.connect(`${process.env.MONGODB_URI}/MediMeet`);
};

export default connectDB;
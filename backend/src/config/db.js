import mongoose from "mongoose";

export const ConDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("DB Connected successfully")
    } catch (error) {
        console.error("Failed to connect to DB", error)
        process.exit(1);
    }
}
import mongoose from 'mongoose'

const movieSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    }, 
    summary: {
        type: String,
        required: false
    },
    image: {
        type: String,
        required: false
    }, 
    category: {
        type: String,
        enum: ["Movie", "Series"],
        default: "Movie",
        required: false
    }
}, {timestamps: true})

const Movie = mongoose.model("Task", movieSchema)

export default Movie
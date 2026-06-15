import Movie from "../models/movie.js";

export async function getAllMovie(req, res) {
    try {
        const movie = await Movie.find().sort({ createdAt: -1})
        res.status(200).json(movie)
    } catch (error) {
        console.error("Failed to fetch movie", error)
        res.status(500).json({message: "Internal error"})
    }
}

export async function getMovie(req, res) {
    try {
        const movie = await Movie.findById(req.params.id)
        if (!movie) {
            res.status(404).json({message: "Cannot find movie"})
        } else {
            res.status(200).json(movie)
        }
    } catch (error) {
        console.error("Fetching the movie failed", error)
        res.status(500).json({message: "Fetching failed"})
    }
}

export async function listMovie(req, res) {
    try {
        const {title, summary, image, category} = req.body
        const movie = new Movie({title, summary, image, category})

        const postMovie = await movie.save()
        res.status(200).json(postMovie)
    } catch (error) {
        console.error("Failed to create Movie", error)
        res.status(500).json({message: "Internal Error"})
    }
}

export async function updateMovie(req, res) {
    try {
        const {title, summary, image, category} = req.body
        const updateMovie = await Movie.findByIdAndUpdate(
            req.params.id,
            {title, summary, image, category},
            {new: true}
        )
        
        if (!updateMovie) {
            res.status(404).json({messsage: "Movie not found"})
        } else {
            res.status(201).json(updateMovie)
        }
    } catch (error) {
        console.error("Failed in updating the movie", error)
        res.status(500).json({message: "Internal Error"})
    }
}

export async function deleteMovie(req, res) {
    try {
        const movie = await Movie.findByIdAndDelete(req.params.id)

        if (!movie) {
            res.status(404).json({message: "Movie not found"})
        } else {
            res.status(200).json({message: "Deleted successfully"})
        }
    } catch (error) {
        console.error("Deleting the movie failed", error)
        res.status(500).json({message: "Internal Error"})
    }
}
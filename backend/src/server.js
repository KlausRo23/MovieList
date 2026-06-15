import express from 'express';
import dotenv from 'dotenv'
import cors from 'cors'

import movieRoutes from './routes/movieRoutes.js'
import { ConDB } from './config/db.js'
import limiter from './middleware/ratelimiter.js';


dotenv.config()

const app = express()
const PORT = process.env.PORT || 1000


app.use(cors({
    origin: "http://localhost:5173"
}))

app.use(express.json({ limit: '10mb' }))        // ← add this
app.use(express.urlencoded({ limit: '10mb', extended: true })) // ← and this

app.use(limiter)

app.use("/api/movie", movieRoutes)


ConDB().then(() => {
    app.listen(PORT, () => {
        console.log("Server listening to:", PORT)
    })
})
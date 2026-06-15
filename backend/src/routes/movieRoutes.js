import { Router } from "express";

import { getAllMovie, getMovie, listMovie, 
    updateMovie, deleteMovie} from '../controllers/movieController.js'

const router = Router()

router.get("/", getAllMovie)
router.get("/:id", getMovie)
router.post("/list", listMovie)
router.put("/:id", updateMovie)
router.delete("/:id", deleteMovie)

export default router;
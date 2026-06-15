import { PencilIcon, PlusCircleIcon, Trash2Icon } from 'lucide-react'
import React from 'react'
import { Link, useNavigate } from 'react-router'
import toast from 'react-hot-toast'
import api from '../lib/axios'

function MovieCard ({ movie, setMovies }) {
  const navigate = useNavigate()

  const handleEdit = (e) => {
    e.preventDefault()
    e.stopPropagation()
    navigate(`/movie/${movie._id}`)
  }

    const handleDelete = async(e) => {
      e.preventDefault() 
      e.stopPropagation()
    if (!window.confirm("Are you sure you want to delete this note?")) return;

    try {
      await api.delete(`/movie/${movie._id}`)
      setMovies((prev) => prev.filter((m) => m._id !== movie._id))
      toast.success(`Successfully removed a ${movie.category} from the list`)
    } catch (error) {
      console.log("Error deleting note", error);
      toast.error("Failed to delete note");
    }
  }

  return (
    <Link to={`/movie/${movie._id}`} className='w-full h-full'>
      <div className='w-full h-24 flex flex-row rounded-xl overflow-hidden
      border border-gray-700 bg-gray-800 hover:border-blue-500 hover:bg-gray-700
      transition cursor-pointer group'>

        {/* Image */}
        <div className='w-16 h-full bg-gray-900 flex items-center justify-center shrink-0'>
          {movie.image ? (
            <img src={movie.image} alt={movie.title} className='w-full h-full object-cover' />
          ) : (
            <PlusCircleIcon className='w-7 h-7 text-gray-600 group-hover:text-blue-400 transition' />
          )}
        </div>

        {/* Info */}
        <div className='flex flex-row items-center justify-between flex-1 px-4 overflow-hidden'>

          <div className='flex flex-col gap-1 overflow-hidden'>
            <p className='text-white font-medium text-sm truncate'>{movie.title}</p>
            <p className='text-gray-400 text-xs truncate'>{movie.category}</p>
          </div>

          <div className='flex flex-row gap-3 items-center ml-auto
          opacity-0 group-hover:opacity-100 transition shrink-0'>
            <Trash2Icon onClick={handleDelete}
              className='w-4 h-4 text-red-400 hover:text-red-300 cursor-pointer' />
            <PencilIcon onClick={handleEdit}
              className='w-4 h-4 text-gray-400 hover:text-white cursor-pointer' />
          </div>

        </div>

      </div>
    </Link>
  )
}

export default MovieCard
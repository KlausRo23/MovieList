import React, { useEffect, useState } from 'react'
import NavBar from '../component/NavBar'
import MovieCard from '../component/MovieCard'

import api from '../lib/axios'
import toast from 'react-hot-toast'

function Home() {

  const [rateLimited, setRateLimited] = useState(true)
  const [loading, setLoading] = useState(true)
  const [movies, setMovies] = useState([])
  const [filter, setFilter] = useState("All")

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await api.get("/movie")
        console.log(res.data)
        setMovies(res.data)
        setRateLimited(false)
      } catch (error) {
        console.error("Failed to fetch Notes", error)
        if (error.response?.status === 429) {
          setRateLimited(true)
        } else {
          toast.error("Failed to fetch Notes")
        }
      } finally {
        setLoading(false)
      }
    }

    fetchMovies();
  }, [])

  const filtered = movies.filter((movie) => {
    if (filter === "All") 
      return true
      return movie.category === filter
  })

  return (
    <div className='h-screen overflow-hidden bg-gray-950 text-white flex flex-col'>

      <header>
        <NavBar />
      </header>

      <div className='flex-1 min-h-0 py-10 px-20 flex flex-col gap-6'>

        {/* Header Row */}
        <div className='flex flex-row justify-between items-start gap-6'>
          <div className='flex flex-col gap-1 max-w-xl'>
            <h1 className='text-2xl font-semibold text-white'>My Watchlist</h1>
            <p className='text-gray-400 text-sm leading-relaxed'>
              A collection of movies and series I'll watch when I have free time.
              For now, staying focused on upskilling and building projects.
            </p>
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className='bg-gray-800 text-white border border-gray-700
            py-2 px-4 h-10 rounded-lg text-sm font-medium cursor-pointer
            hover:border-blue-500 focus:outline-none focus:border-blue-500
            transition appearance-none'>
            <option value="All">All</option>
            <option value="Movie">Movie</option>
            <option value="Series">Series</option>
          </select>
        </div>

        {/* Divider */}
        <div className='border-t border-gray-800' />

        {/* Movie Cards Grid */}
        <div className='flex-1 min-h-0 grid grid-cols-4 auto-rows-max gap-3
        overflow-y-auto'>
          {filtered.map((movie) => (
            <MovieCard key={movie._id} movie={movie} setMovies={setMovies} />
          ))}
        </div>

      </div>
    </div>
  )
}

export default Home
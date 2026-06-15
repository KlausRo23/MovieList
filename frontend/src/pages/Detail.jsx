import { ArrowBigLeft, PlusCircleIcon } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import api from '../lib/axios'
import toast from 'react-hot-toast'

function Detail() {

  const [loading, setLoading] = useState(true)
  const [movie, setMovie] = useState(null)
  const [saving, setSaving] = useState(false)
  const [preview, setPreview] = useState(null)

  const navigate = useNavigate()
  const { id } = useParams()

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await api.get(`/movie/${id}`)
        setMovie(res.data)
      } catch (error) {
        console.error("Failed to fetch data", error)
        toast.error("Failed to fetch data", { duration: 4000 })
      } finally {
        setLoading(false)
      }
    }
    fetchMovies()
  }, [id])

  const handleImage = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const canvas = document.createElement('canvas')
    const img = new Image()
    img.onload = () => {
      const maxWidth = 500
      const scale = Math.min(1, maxWidth / img.width)
      canvas.width = img.width * scale
      canvas.height = img.height * scale
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
      const compressed = canvas.toDataURL('image/jpeg', 0.7)
      setPreview(compressed)
      setMovie({ ...movie, image: compressed })
    }
    img.src = URL.createObjectURL(file)
  }

  const handleSave = async() => {
    if (!movie.title.trim() || !movie.summary.trim()) {
      toast.error("Title and Summary cannot be empty")
      return;
    }

    setSaving(true);

    try {
      await api.put(`/movie/${id}`, {
        title: movie.title,
        summary: movie.summary,
        category: movie.category,
        image: movie.image
      })
      toast.success("Succcessfully updated the note")
      navigate("/")
    } catch (error) {
      console.error("Failed editing the data", error)
      toast.error("Failed in updating the data")
    } finally {
      setSaving(false)
    }
  }
  // ← fix: don't render until movie is loaded
  if (loading) return <div className='min-h-screen bg-gray-950 text-white flex items-center justify-center'>Loading...</div>
  if (!movie) return <div className='min-h-screen bg-gray-950 text-white flex items-center justify-center'>Movie not found.</div>

  return (
    <div className='min-h-screen bg-gray-950 text-white p-8'>

      <Link to={"/"}>
        <p className='flex flex-row gap-2 text-gray-400 hover:text-white transition mb-6 w-fit'>
          <ArrowBigLeft /> Back
        </p>
      </Link>

      <div className='flex justify-center'>
        <div className='flex flex-row gap-8 w-2/3'>

          {/* Left - Image */}
          <label className='w-64 h-96 bg-gray-800 rounded-xl border-2 border-dashed
          border-gray-700 flex items-center justify-center cursor-pointer
          hover:border-blue-500 hover:bg-gray-700 transition group overflow-hidden'>
            <input type='file' className='hidden' accept='image/*' onChange={handleImage} />
            {preview || movie.image ? (
              <img src={preview || movie.image} alt={movie.title} className='w-full h-full object-cover' />
            ) : (
              <div className='flex flex-col items-center gap-2'>
                <PlusCircleIcon className='text-gray-600 group-hover:text-blue-400 transition w-12 h-12' />
                <span className='text-xs text-gray-600 group-hover:text-blue-400 transition'>
                  Upload Image
                </span>
              </div>
            )}
          </label>

          {/* Right - Details */}
          <div className='flex-1 flex flex-col gap-6'>

            {/* Title + Category */}
            <div className='flex flex-row items-end gap-4'>
              <div className='flex flex-col gap-1'>
                <label className='text-xs text-gray-400 uppercase tracking-widest'>Movie Title</label>
                <input
                  type='text'
                  placeholder='Enter movie title...'
                  className='bg-gray-800 text-white rounded-lg px-4 py-2.5 border
                  border-gray-700 focus:outline-none focus:border-blue-500
                  placeholder:text-gray-600 text-sm w-72 transition'
                  value={movie.title}
                  onChange={(e) => setMovie({ ...movie, title: e.target.value })}
                />
              </div>

              <div className='flex flex-row gap-4 pb-2.5'>
                <label className='flex items-center gap-2 text-sm text-gray-400 cursor-pointer hover:text-white transition'>
                  <input type="radio" name="category" value="Movie"
                    checked={movie.category === "Movie"}
                    onChange={(e) => setMovie({ ...movie, category: e.target.value })}
                    className='accent-blue-500' />
                  Movie
                </label>
                <label className='flex items-center gap-2 text-sm text-gray-400 cursor-pointer hover:text-white transition'>
                  <input type="radio" name="category" value="Series"
                    checked={movie.category === "Series"}
                    onChange={(e) => setMovie({ ...movie, category: e.target.value })}
                    className='accent-blue-500' />
                  Series
                </label>
              </div>
            </div>

            {/* Textarea */}
            <div className='flex flex-col gap-2'>
              <label className='text-xs text-gray-400 uppercase tracking-widest'>Description</label>
              <textarea
                rows={8}
                placeholder='Write a description...'
                className='w-full bg-gray-800 text-white rounded-xl p-4 resize-none
                border border-gray-700 focus:outline-none focus:border-blue-500
                placeholder:text-gray-600 transition'
                value={movie.summary}
                onChange={(e) => setMovie({ ...movie, summary: e.target.value })}
              />
            </div>

            {/* Buttons */}
            <div className='flex flex-row gap-3'>
              <button className='flex-1 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500
              active:scale-95 transition font-medium text-sm'>
                Edit
              </button>
              <button className='flex-1 py-2.5 rounded-lg bg-gray-800 hover:bg-gray-700
              border border-gray-700 active:scale-95 transition font-medium text-sm'
              onClick={handleSave}>
                Save Changes
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default Detail
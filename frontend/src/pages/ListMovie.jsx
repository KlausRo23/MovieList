import { ArrowBigLeft, PlusCircleIcon } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router'

import api from '../lib/axios'

function ListMovie() {

  const [loading, setLoading] = useState(false)
  const [title, setTitle] = useState("")
  const [summary, setSummary] = useState("")
  const [image, setImage] = useState(null)
  const [category, setCategory] = useState("Movie")
  const [preview, setPreview] = useState(null)

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!title.trim() || !summary.trim()) {
      toast.error("All fields are required")
      return;
    }
    setLoading(true)

    try {
      await api.post("/movie/list", {
        title,
        summary,
        category,
        image
      })
      toast.success("Movie listed successfully")
      navigate("/")
    } catch (error) {
      console.error("Failed in listing movie")    

      if (error.response?.status === 429) {
        toast.error("Slow down bro", {
          duration: 5000,
        })
      } else {
        toast.error("Failed in listing movie")
      }
    } finally {
      setLoading(false)
    }
  }

    const handleImage = (e) => {
      const file = e.target.files[0]
      if (file) {
        const reader = new FileReader()
        reader.onloadend = () => {
          setPreview(reader.result)
          setImage(reader.result) // base64 string, MongoDB accepts this
        }
        reader.readAsDataURL(file)
      }
    }
  
  return (
    <div className='h-screen w-screen flex flex-row bg-gray-950 text-white p-10 gap-6'>

      {/* Left - Image Upload */}
      <div className='flex-1 flex flex-col gap-4 min-h-0'>
        <Link to={"/"}>
          <p className='flex flex-row gap-2 text-gray-400 hover:text-white transition w-fit'>
            <ArrowBigLeft /> Back
          </p>
        </Link>

        <label className='w-full flex-1 border-2 border-dashed border-gray-700
        rounded-xl flex flex-col items-center justify-center gap-3
        cursor-pointer hover:border-blue-500 hover:bg-gray-800 transition group'>
          <input type='file' className='hidden' accept='image/*' onChange={handleImage} />
            {/* show preview or icon */}
            {preview ? (
              <img src={preview} alt="preview" className='w-full h-full object-cover rounded-xl' />
            ) : (
              <>
                <PlusCircleIcon className='size-20 text-gray-600 group-hover:text-blue-400 transition' />
                <p className='text-gray-500 group-hover:text-blue-400 text-sm font-medium transition'>
                  Click to Upload Photo
                </p>
              </>
            )}
        </label>
      </div>

      {/* Right - Form */}
      <div className='flex-1 flex flex-col rounded-xl overflow-hidden'>

        {/* Title + Category */}
        <div className='flex flex-row p-5 gap-4 items-end'>
          <div className='flex-1 flex flex-col gap-1'>
            <label className='text-xs text-gray-400 uppercase tracking-widest'>Title</label>
            <input
              type='text'
              placeholder='Once we were us...'
              className='bg-gray-800 text-white rounded-lg px-4 py-2.5 border
              border-gray-700 focus:outline-none focus:border-blue-500
              placeholder:text-gray-600 text-sm transition'
              value={title} 
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className='flex flex-row gap-4 pb-2.5'>
            <label className='flex items-center gap-2 text-sm text-gray-400
            cursor-pointer hover:text-white transition'>
              <input type='radio' name='category' className='accent-blue-500'
              value="Movie" checked={category === "Movie"} onChange={(e) => setCategory(e.target.value)}/>
              Movie
            </label>
            <label className='flex items-center gap-2 text-sm text-gray-400
            cursor-pointer hover:text-white transition'>
              <input type='radio' name='category' className='accent-blue-500' 
              value="Series" checked={category === "Series"} onChange={(e) => setCategory(e.target.value)}/>
              Series
            </label>
          </div>
        </div>

        {/* Summary + Buttons */}
        <div className='flex flex-col flex-1 p-5 gap-4'>
          <div className='flex flex-col gap-1 flex-1'>
            <label className='text-xs text-gray-400 uppercase tracking-widest'>Summary</label>
            <textarea
              placeholder='Write a summary...'
              className='flex-1 w-full bg-gray-800 text-white rounded-xl p-4
              resize-none border border-gray-700 focus:outline-none
              focus:border-blue-500 placeholder:text-gray-600 transition'
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />
          </div>

          <div className='flex flex-row gap-3'>
            <button className='flex-1 py-2.5 rounded-lg bg-gray-800 border
            border-gray-700 hover:bg-gray-700 active:scale-95 transition
            text-sm font-medium' 
            onClick={() => {setTitle(''), setSummary(''), setCategory(''), setImage(null)}}>
              Clear
            </button>
            <button className='flex-1 py-2.5 rounded-lg bg-blue-600
            hover:bg-blue-500 active:scale-95 transition text-sm font-medium'
            onClick={handleSubmit} disabled={loading}>
              {loading ? "Listing..." : "List"}
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default ListMovie
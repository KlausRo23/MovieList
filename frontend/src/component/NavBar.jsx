import React from 'react'
import {Film, PlusIcon} from 'lucide-react'
import { Link } from 'react-router'
function NavBar() {
  return (
    <div>
      <div className='min-w-screen h-24 py-4 px-10 border-b-2 flex flex-row justify-between
      items-center'>
        <div className='flex flex-row gap-3 items-center group'>
          <Film className='size-16 bg-black text-red-700 p-2 rounded-full group-hover:bg-red-700
          group-hover:text-black transition duration-500 group-hover:rotate-[360deg]'/>
          <div>
            <h1 className='text-2xl font-bold tracking-widest'>My Watchlist</h1>
            <p className='tracking-widest font-[Cavaet] text-lg'>
              My Favorite list of movie and series</p>
          </div>
        </div>

        <div className="relative w-80 group">
          <input
            type="text"
            placeholder="Search..."
            className="w-full px-4 py-2 pl-10 rounded-full border border-gray-300 
            outline-none text-black"
          />

          <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2
                      bg-white border border-gray-200 rounded-lg px-3 py-1.5
                      text-sm text-gray-500 whitespace-nowrap =
                      opacity-0 translate-y-1 transition-all duration-200
                      group-hover:opacity-100 group-hover:translate-y-0">
            Search for anything
          </div>
        </div>
        
        <div>
          <Link to={"/movie/list"}>
          <button className='flex flex-row gap-2 border-1 rounded-full
          p-3 bg-green-400 text-lg items-center font-semibold border-black
          hover:bg-green-300'>
            <PlusIcon /> Add to Watchlist</button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default NavBar
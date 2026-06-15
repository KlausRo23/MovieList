import React from 'react'
import { Route, Routes } from 'react-router'
import Home from './pages/Home.jsx'
import Detail from './pages/Detail.jsx'
import ListMovie from './pages/ListMovie.jsx'

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/movie/:id" element={<Detail />} />
        <Route path="/movie/list" element={<ListMovie />} />
      </Routes>
    </div>
  )
}

export default App
import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Books from './pages/Books'
import NotFound from './pages/NotFound'
import BookDetails from './components/BookDetails'
import { Toaster } from 'react-hot-toast'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/books' element={<Books/>}/>
        <Route path='/bookdetails/:id' element={<BookDetails/>}/>
        <Route path='/*' element={<NotFound/>}/>
      </Routes>

      <Toaster/>
    </div>
  )
}

export default App
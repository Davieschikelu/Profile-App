import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Home from './pages/Home'
import Nav from './components/Nav'
import Resume from './pages/Resume'
import Contact from './pages/Contact'
import Projects from './pages/Projects'
import Footer from './components/Footer'
import Certificates from './pages/certificates'

function App() {
  

  return (
   <Router>
  <div className='bg-gray-200 max-h-screen'>
     <Nav/>
    <div className='px-13 bg-gray-200'>
     <Routes>
      <Route path='/' element={<Home/>}/>
       <Route path='/resume' element={<Resume/>}/>
      <Route path='/project' element={<Projects/>}/>
      <Route path='/certificates' element={<Certificates/>}/>
        <Route path='/contact' element={<Contact/>}/>
     </Routes>
    </div>
    <Footer/>
  </div>
    </Router>
  )
}

export default App

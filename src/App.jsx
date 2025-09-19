import React from 'react'
import Home from './Pages/Home'
import Cwork from './Pages/Cwork'
import Services from './Pages/Services'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import NotFound from './Pages/NotFound'
import Project from './Pages/Project'
import Login from './Pages/Login'
import Page from './Pages/Page'
import Register from './Pages/Register'
import Contact from './Pages/Contact'

const App = () => {
  return (
    <>
    {/* <Home/>
    <Services/> */}
    
    <Router>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/service' element={<Services/>}/>
        <Route path='/cwork' element={<Cwork/>}/>
        <Route path='*' element={<NotFound/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/project' element={<Project/>}/>
        <Route path='/page' element={<Page/>}/>
        <Route path='/Register' element={<Register/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes>
    </Router>
    </>
  )
}

export default App
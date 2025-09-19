import React, { useState } from 'react'
import logo from "../assets/vector.svg"
import vector4 from "../assets/Vector (4).svg"
import vector5 from "../assets/Vector (5).svg" 
import { Link } from 'react-router-dom'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className='bg-[#55E6A5] text-[20px] font-poppins'>
      {/* Top Navbar */}
      <div className='flex items-center justify-between p-[10px] h-[70px]'>
        {/* Logo */}
        <h1 className='flex items-center gap-2'>
          <img src={logo} alt="logo" width={25} />
          Logistic
        </h1>

        {/* Desktop Links */}
        <ul className='hidden md:flex gap-[30px]'>
          <li><a href="#">Home</a></li>
          <li><a href="/#services">Service</a></li>
          <li><Link to = "/project">Project</Link></li>
          <li><Link to = "/page">Page</Link></li>
          <li><Link to = "/contact">Contact us</Link></li>
        </ul>

        {/* Desktop Button */}
        <button className='hidden md:block text-white bg-black w-[150px] h-[50px] rounded-[10px]'><Link to = "/login">
          Login
        </Link></button>

        {/* Mobile Hamburger */}
        <div className='md:hidden'>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className='text-black text-[28px] focus:outline-none'
          >
            {menuOpen ? "✖" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className='md:hidden flex flex-col gap-4 px-6 pb-4'>
          <ul className='flex flex-col gap-3'>
            <li><a href="#">Home</a></li>
            <li><a href="#">Service</a></li>
            <li><a href="#">Project</a></li>
            <li><a href="#">Page</a></li>
            <li><a href="#">Contact us</a></li>
          </ul>
          <button className='text-white bg-black w-full h-[45px] rounded-[10px]'>
            Login
          </button>
        </div>
      )}
    </div>
  )
}

export default Navbar
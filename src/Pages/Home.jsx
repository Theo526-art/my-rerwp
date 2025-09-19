import React from 'react'
import Navbar from '../Component/Navbar'
import image1 from '../assets/Vector (4).svg'
import Services from './Services'
import Project from './Project'
import Page from './Page'
import Contact from './Contact'
import Fetch from './Fetch'
import Footer from '../Component/Footer'

// import Hero from '../component/Hero'
function Home() {
  return (
    <div>
      <Navbar />
 <div className='flex justify-center gap-[200px] bg-[black]'>
  
  <div className=' mt-[70px]' >
<span className='font-bold text-[60px] text-[white]'>Make your <br /> business <br /> <span className='text-[#55E6A5]'>more powerful</span> <br /> with us</span>

<p className='mt-[30px] text-[white] '>
  Lorem Ipsum is a dummy text used in the printing and <br />
   typesetting industry. It has been the industry's standard <br />
    placeholder text since the 1500s, originating from a scrambled <br />
     version of a work by the Roman philosopher Cicero. <br />
Lorem IpsumYou can easily generate Lorem Ipsum text in
</p>
<button className='w-[150px] mt-[30px] mb-[30px] border-2 border-[#55E6A5] rounded-[10px] p-[10px] text-[#55E6A5] bg-[black] font-bold'>
  View more
</button>
  </div>
  <div className='mt-[70px]'>
<img src={image1} alt="" className='w-[500px] h-[500px]'/>
  </div>
 </div>
<section id="services" className= "min-h-screen bg-gray-1000 scroll">
      <Services/>
      </section>
      <Project/>
      <Page/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default Home
import React from 'react'
import vector5 from "../assets/Vector (5).svg"
import vector6 from "../assets/Vector (6).svg"
import vector7 from "../assets/Vector (7).svg"
const Services = () => {
  return (
    <div>
    <div>
        <ul className='flex gap-[10%] bg-[#55E6A5] h-[8vh] w-[100%] items-center  font-bold   text-[20px] font-poppins  justify-space-around pl-[10%]'>
            <li>Hubspot</li>
             <li>Buffer</li>
              <li>Stripe</li>
               <li className='flex'><img src={vector5} alt="" className='w-[15px]' ></img>Framer</li>
                   <li className='flex'><img src={vector6} alt="" className='w-[25px]' ></img>Dropbox</li>
                 <li className=''>Netflix</li>
        </ul>
    </div>
    <div className='text-center  bg-[black] text-[white]'>
        <button className='text-[#55E6A5] bg-[black] border-1 border-#55E6A5 rounded-[50px] p-[6px] mt-[50px] mb-[20px] '>Our Services</button>
        <h1 className='text-[40px] font-bold font-Georgia mb-[20px]'>Explore what services<br/>we're offering</h1>
        <p className='pb-[20px]'>Every one of us loves something different. So explore the world through the lens<br/> of our visual capabilities and fin what you love</p>
        
    </div>
    <div className="p-[40px] bg-[black] grid grid-cols-3">
            <div className='w-[70%] h-[40vh] border-2 border-gray-500 outline-red mt-[50px] text-center rounded-[17px] bg-gray-900 hover:scale-105  duration-500 cursor-pointer hover:bg-[#55E6A5] '>
                <img src={vector7} alt="" className='flex justify-center  bg-[white]  w-[30px] ml-[150px] mb-[40px] mt-[50px]'/>
                <h1 className='text-[23px] font-bold mb-[20px] text-[white]'>Development</h1>
                <p className='text-[12px] text-white/70'>Create a platform with the best and coolest quality from us</p>
            </div>
            <div className='w-[70%] h-[40vh] border-2 border-gray-500 outline-red mt-[50px] text-center rounded-[17px] bg-gray-900 hover:scale-105  duration-500 cursor-pointer hover:bg-[#55E6A5] '>
                <img src={vector7} alt="" className='flex justify-center  bg-[white]  w-[30px] ml-[150px] mb-[40px] mt-[50px]'/>
                <h1 className='text-[23px] font-bold mb-[20px] text-[white]'>Development</h1>
                <p className='text-[12px] text-white/70'>Create a platform with the best and coolest quality from us</p>
            </div>
            <div className='w-[70%] h-[40vh] border-2 border-gray-500 outline-red mt-[50px] text-center rounded-[17px] bg-gray-900 hover:scale-105  duration-500 cursor-pointer hover:bg-[#55E6A5] '>
                <img src={vector7} alt="" className='flex justify-center  bg-[white]  w-[30px] ml-[150px] mb-[40px] mt-[50px]'/>
                <h1 className='text-[23px] font-bold mb-[20px] text-[white]'>Development</h1>
                <p className='text-[12px] text-white/70'>Create a platform with the best and coolest quality from us</p>
            </div>
            <div className='w-[70%] h-[40vh] border-2 border-gray-500 outline-red mt-[50px] text-center rounded-[17px] bg-gray-900 hover:scale-105  duration-500 cursor-pointer hover:bg-[#55E6A5] '>
                <img src={vector7} alt="" className='flex justify-center  bg-[white]  w-[30px] ml-[150px] mb-[40px] mt-[50px]'/>
                <h1 className='text-[23px] font-bold mb-[20px] text-[white]'>Development</h1>
                <p className='text-[12px] text-white/70'>Create a platform with the best and coolest quality from us</p>
            </div>
            <div className='w-[70%] h-[40vh] border-2 border-gray-500 outline-red mt-[50px] text-center rounded-[17px] bg-gray-900 hover:scale-105  duration-500 cursor-pointer hover:bg-[#55E6A5] '>
                <img src={vector7} alt="" className='flex justify-center  bg-[white]  w-[30px] ml-[150px] mb-[40px] mt-[50px]'/>
                <h1 className='text-[23px] font-bold mb-[20px] text-[white]'>Development</h1>
                <p className='text-[12px] text-white/70'>Create a platform with the best and coolest quality from us</p>
            </div>
           <div className='w-[70%] h-[40vh] border-2 border-gray-500 outline-red mt-[50px] text-center rounded-[17px] bg-gray-900 hover:scale-105  duration-500 cursor-pointer hover:bg-[#55E6A5] '>
                <img src={vector7} alt="" className='flex justify-center  bg-[white]  w-[30px] ml-[150px] mb-[40px] mt-[50px]'/>
                <h1 className='text-[23px] font-bold mb-[20px] text-[white]'>Development</h1>
                <p className='text-[12px] text-white/70'>Create a platform with the best and coolest quality from us</p>
            </div>
        </div>
    </div>
  )
}

export default Services

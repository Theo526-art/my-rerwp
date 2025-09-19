import React from 'react'
import vector10 from "../assets/Vector (10).svg"
import vector12 from "../assets/vector12.webp"
<link href="https://cdn.jsdelivr.net/npm/remixicon/fonts/remixicon.css" rel="stylesheet"></link>
import { FaCheckCircle } from "react-icons/fa";
import vector11 from "../assets/Vector (12).svg"

const plans = [
  {
    name: "Starter",
    title: "Nemo enim ipsom valuptatem  quia\n valuptas sit aspernatur out",
    price: "$50/Month",
    subtitle: "Free plan for all users",
    features: [
      "Unlimited URL Shortening",
      "Basic Link Analytics",
      "Customizable Short Links",
      "Standard Support",
      "Ad-supported",
      "advert in class"
     
    ],
  },
  {
    name: "Professional",
     title: "Nemo enim ipsom valuptatem  quia\n valuptas sit aspernatur out",
    price: "$80/month",
    subtitle: "Ideal for business creators",
    features: [
      "Enhanced Link Analytics",
      "Custom Branded Domains",
      "Advanced Link Customization",
      "Priority Support",
      "Ad-free Experience",
    ],
    highlight: true,
  },
  {
    name: "Teams",
     title: "Nemo enim ipsom valuptatem  quia\n valuptas sit aspernatur out",
    price: "$120/month",
    subtitle: "Share with up to 10 users",
    features: [
      "Team Collaboration",
      "User Roles and Permissions",
      "Enhanced Security",
      "API Access",
      "Dedicated Account Manager",
    ],
  },
];


const Page = () => {
  return (
    <div>
       <div className='text-center  bg-[black] text-[white]'>
        <button className='text-[#55E6A5] bg-[black] border-1 border-#55E6A5 rounded-[50px] p-[6px] mt-[50px] mb-[20px] '>Our team</button>
        <h1 className='text-[40px] font-bold font-Georgia mb-[20px]'>Meet our Team member</h1>
        <p className='pb-[20px]'>Some creative designs created by our agency</p>
        
    </div> 
    <div className="p-[40px] bg-[black] grid grid-cols-3 ">
                    <div className='w-[70%] h-[77vh] border-2 border-gray-500 outline-red mt-[50px] text-center rounded-[17px] bg-[black] hover:scale-105  duration-500 cursor-pointer hover:bg-[#55E6A5] p-[15px]'>
                        <h1 className='text-[23px] font-bold mb-[20px] text-[white]'>Bessie Copper</h1>
                        <p className='text-[18px] text-white/70 p-[10px]'>Grpahic designer</p>
                        <img src={vector10} alt="" className='  bg-[white]  w-[100%] rounded-[7px]'/>
                         <div className='bg-[white] rounded-[60%] flex justify-center align-center w-[70px] ml-[6rem] hover:bg-[lightgreen]'><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M11 11V7H13V11H17V13H13V17H11V13H7V11H11ZM12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20Z"></path></svg></div>
                    </div>
                    <div className='w-[70%] h-[77vh] border-2 border-gray-500 outline-red mt-[50px] text-center rounded-[17px] bg-[black] hover:scale-105  duration-500 cursor-pointer hover:bg-[#55E6A5] p-[15px]'>
                        <h1 className='text-[23px] font-bold mb-[20px] text-[white]'>Bessie Copper</h1>
                        <p className='text-[18px] text-white/70 p-[10px]'>Grpahic designer</p>
                        <img src={vector10} alt="" className='  bg-[white]  w-[100%] rounded-[7px]'/>
                         <div className='bg-[white] rounded-[60%] flex justify-center align-center w-[70px] ml-[6rem] hover:bg-[lightgreen]'><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M11 11V7H13V11H17V13H13V17H11V13H7V11H11ZM12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20Z"></path></svg></div>
                    </div>
                    <div className='w-[70%] h-[77vh] border-2 border-gray-500 outline-red mt-[50px] text-center rounded-[17px] bg-[black] hover:scale-105  duration-500 cursor-pointer hover:bg-[#55E6A5] p-[15px]'>
                        <h1 className='text-[23px] font-bold mb-[20px] text-[white]'>Jenny Wilson</h1>
                        <p className='text-[18px] text-white/70 p-[10px]'>Web Developer</p>
                        <img src={vector11} alt="" className='  bg-[white]  w-[100%] rounded-[7px]'/>
                         <div className='bg-[white] rounded-[60%] flex justify-center align-center w-[70px] ml-[6rem] hover:bg-[lightgreen]'><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M11 11V7H13V11H17V13H13V17H11V13H7V11H11ZM12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20Z"></path></svg></div>
                    </div>
                    </div>
                     <div className='text-center  bg-[black] text-[white]'>
        <button className='text-[#55E6A5] bg-[black] border-1 border-#55E6A5 rounded-[50px] p-[6px] mt-[50px] mb-[20px] '>client says</button>
        <h1 className='text-[40px] font-bold font-Georgia mb-[20px]'>Our happy customers say</h1>
        <p className='pb-[20px]'>Some creative designs created by our agency</p>
    </div> 
    <div className='bg-[black] flex justify-center gap-[40px] '>
      <main className='bg-[white] w-[4vw] h-[8vh] rounded-[60%] border-3 border-[white] flex-col  justify-center hover:bg-[#55E6A5] transition duration-300 ease-in-out cursor-pointer mt-[150px]'>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M10.8284 12.0007L15.7782 16.9504L14.364 18.3646L8 12.0007L14.364 5.63672L15.7782 7.05093L10.8284 12.0007Z"></path></svg>
      </main>
      <div className='bg-[#55E6A5] width-[20vw]'>
         <i className="ri-home-2-line text-2xl"></i> 
      </div>
      <div className='bg-[#55E6A5] rounded-[15px] p-[30px] w-[70%] flex h-[63vh]'>
        <div>
        <h1 className="text-[22px] font-bold mb-[18px]">Gymstory</h1>
        <h1 className="text-[22px] font-bold mb-[18px]">Kornix is the best digital agency i<br/> have ever seen! Highly<br/> Recomended</h1>
        <h1 className=''>i recently hired ideapeel for a custom web development<br/> project and couldn't be happier with the results. The team was<br/> able to bring my unique ideas to life adn create a website that truely stands out</h1><br/>
        <span className='font-bold mt-[30px]'>Diana Loreza</span><br/>
        <span>Director of Gymstory</span>
        </div>
        <img src={vector12} alt="" className='w-[30vw] h-[55vh] ml-[50px] border-15 border-[white] rounded-[80%]'/>
      </div>
      <div>
        <main className='bg-[white] w-[4vw] h-[8vh] rounded-[60%] border-3 border-[white] flex-col  justify-center hover:bg-[#55E6A5] transition duration-300 ease-in-out cursor-pointer mt-[150px]'>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M13.1717 12.0007L8.22192 7.05093L9.63614 5.63672L16.0001 12.0007L9.63614 18.3646L8.22192 16.9504L13.1717 12.0007Z"></path></svg>
      </main>
      </div>
    </div>
     <div className='text-center  bg-[black] text-[white]'>
        <button className='text-[#55E6A5] bg-[black] border-1 border-#55E6A5 rounded-[50px] p-[6px] mt-[50px] mb-[20px] '>Pricing Plans</button>
        <h1 className='text-[40px] font-bold font-Georgia mb-[20px]'>Choose a plan that<br/> works for you</h1>
        <p className='pb-[20px]'>Some creative designs created by our agency</p> 


        <div className="flex flex-col md:flex-row justify-center items-center gap-6 p-6">
      {plans.map((plan, index) => (
        <div
          key={index}
          className={`w-80 h-[80vh] p-6 rounded-xl shadow-md border transition-transform transform hover:scale-105 
            ${plan.highlight ? "bg-[black] text-white hover:bg-[#55E6A5] hover:text-black" : "bg-[black] text-white hover:bg-[#55E6A5] hover:text-black"} `}
        >
          <h3 className="text-[30px] font-semibold">{plan.name}</h3>
           <p className="text-sm mb-4  mt-[10px]">{plan.title}</p>
          <h2 className="text-2xl font-bold my-2 border-b-2 p-[20px]">{plan.price}</h2>
          <p className="text-sm mb-4 ">{plan.subtitle}</p>

          <ul className="space-y-2 mb-6">
            {plan.features.map((feature, i) => (
              <li key={i} className="flex items-center gap-2 text-sm">
                <FaCheckCircle
                  className={`${
                    plan.highlight ? "" : "text-[white]"
                  }`}
                />
                {feature}
              </li>
            ))}
          </ul>

          <button
            className={`w-full py-2 rounded-lg font-semibold transition-colors 
              ${
                plan.highlight
                  ? "bg-gray-500 mt-[50px] text-black hover:bg-[black] hover:text-[white]"
                  : "bg-gray-500 mt-[50px] text-black hover:bg-[black] hover:text-[white]"
              }`}
          >
            Buy Now
          </button>
        </div>
      ))}
    </div>
        
    </div> 
    </div>
  )
}

export default Page

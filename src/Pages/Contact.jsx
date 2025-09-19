import React from 'react'
import {useFormik} from 'formik'

const initialValues = {
     Name:"",
     email:"",
     message:"",
}
const validate = (values) => {
  const errors = {}

  if(!values.Name){
    errors.Name = "Required"
  }
  if(!values.email){
    errors.email = "Required"
  }else if(!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/i.test(values.email)){
    errors.email = "invalid email"
  }if(!values.message){
    errors.message = "Required"
  }
  return errors
}
const Contact = () => {
  const formik = useFormik({
    initialValues,
    validate,
    onSubmit: (values) =>{
      console.log(values)
      alert("Thank you so much for contacting us")
    }
  })
  return (
    <div>
       <div className='text-center  bg-[black] text-[white] h-[100vh]'>
        <button className='text-[#55E6A5] bg-[black] border-1 border-#55E6A5 rounded-[50px] p-[6px] mt-[50px] mb-[20px] '>Our project</button>
        <h1 className='text-[40px] font-bold font-Georgia mb-[50px]'>The Most common<br/> questions </h1>  

          <div className='flex gap-[30px] font-bold text-[15px] border-2 p-[15px] w-[40%] rounded-[10px] ml-[440px] mb-[10px] '><h1 className='flex gap-[40px]'>How long does it take to to complete a web development project?<svg className='w-[26px] hover:text-[#55E6A5] cursor-pointer' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM11 11H7V13H11V17H13V13H17V11H13V7H11V11Z"></path></svg></h1></div>
           <div className='flex gap-[30px] font-bold text-[15px] border-2 p-[15px] w-[40%] rounded-[10px] ml-[440px] mb-[10px] '><h1 className='flex gap-[40px]'>How long does it take to to complete a web development project?<svg className='w-[26px] hover:text-[#55E6A5] cursor-pointer' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM11 11H7V13H11V17H13V13H17V11H13V7H11V11Z"></path></svg></h1></div>
            <div className='flex gap-[30px] font-bold text-[15px] border-2 p-[15px] w-[40%] rounded-[10px] ml-[440px] mb-[10px] '><h1 className='flex gap-[40px]'>How long does it take to to complete a web development project?<svg className='w-[26px] hover:text-[#55E6A5] cursor-pointer' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM11 11H7V13H11V17H13V13H17V11H13V7H11V11Z"></path></svg></h1></div>
             <div className='flex gap-[30px] font-bold text-[15px] border-2 p-[15px] w-[40%] rounded-[10px] ml-[440px] mb-[10px] '><h1 className='flex gap-[40px]'>How long does it take to to complete a web development project?<svg className='w-[26px] hover:text-[#55E6A5] cursor-pointer' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM11 11H7V13H11V17H13V13H17V11H13V7H11V11Z"></path></svg></h1></div>
              <div className='flex gap-[30px] font-bold text-[15px] border-2 p-[15px] w-[40%] rounded-[10px] ml-[440px] mb-[10px] '><h1 className='flex gap-[40px]'>How long does it take to to complete a web development project?<svg className='w-[26px] hover:text-[#55E6A5] cursor-pointer' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM11 11H7V13H11V17H13V13H17V11H13V7H11V11Z"></path></svg></h1></div>
              <button className="bg-[#55E6A5] p-[10px] rounded-[8px] text-[black] w-[9%] mt-[35px]">See All FAQs</button>
    </div>
<div className='text-center  bg-[black] text-[white] h-[45vh]'>
        <button className='text-[#55E6A5] bg-[black] border-1 border-#55E6A5 rounded-[50px] p-[6px] mt-[50px] mb-[20px] '>Contact us</button>
        <h1 className='text-[40px] font-bold font-Georgia mb-[50px]'>Contact us </h1>  
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,<br/> sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. </p>
        </div>  
     <div className='bg-[black] h-[140vh] p-[50px] flex justify-between'>
      <div>
      <h1 className='text-[30px] font-bold text-[white] mb-[20px]'>Let us know what you<br/> think!</h1>
      <p className='text-[white]  mb-[30px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit,<br/> sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. </p>

      <h1 className='text-[white] mb-[1px] flex gap-[20px]'><svg className='w-[35px]  font-bold p-[5px] h-[30px] bg-[#55E6A5] rounded-[70px] text-[black]' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M3 3H21C21.5523 3 22 3.44772 22 4V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V4C2 3.44772 2.44772 3 3 3ZM20 7.23792L12.0718 14.338L4 7.21594V19H20V7.23792ZM4.51146 5L12.0619 11.662L19.501 5H4.51146Z"></path></svg>Email:<br/>contact@brix.com</h1><br/>
      <h1 className='text-[white] flex gap-[20px]'><svg className='w-[35px]  font-bold p-[5px] h-[30px] bg-[#55E6A5] rounded-[70px] text-[black]' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M9.36556 10.6821C10.302 12.3288 11.6712 13.698 13.3179 14.6344L14.2024 13.3961C14.4965 12.9845 15.0516 12.8573 15.4956 13.0998C16.9024 13.8683 18.4571 14.3353 20.0789 14.4637C20.599 14.5049 21 14.9389 21 15.4606V19.9234C21 20.4361 20.6122 20.8657 20.1022 20.9181C19.5723 20.9726 19.0377 21 18.5 21C9.93959 21 3 14.0604 3 5.5C3 4.96227 3.02742 4.42771 3.08189 3.89776C3.1343 3.38775 3.56394 3 4.07665 3H8.53942C9.0611 3 9.49513 3.40104 9.5363 3.92109C9.66467 5.54288 10.1317 7.09764 10.9002 8.50444C11.1427 8.9484 11.0155 9.50354 10.6039 9.79757L9.36556 10.6821ZM6.84425 10.0252L8.7442 8.66809C8.20547 7.50514 7.83628 6.27183 7.64727 5H5.00907C5.00303 5.16632 5 5.333 5 5.5C5 12.9558 11.0442 19 18.5 19C18.667 19 18.8337 18.997 19 18.9909V16.3527C17.7282 16.1637 16.4949 15.7945 15.3319 15.2558L13.9748 17.1558C13.4258 16.9425 12.8956 16.6915 12.3874 16.4061L12.3293 16.373C10.3697 15.2587 8.74134 13.6303 7.627 11.6707L7.59394 11.6126C7.30849 11.1044 7.05754 10.5742 6.84425 10.0252Z"></path></svg>Phone:<br/>01316203355</h1>
      </div>
      <div className="text-[white] border-2 w-[30vw] h-[95vh] rounded-[12px] p-[60px]">
        <form onSubmit = {formik.handleSubmit}>
          <label htmlFor='Name'>Name</label><br/>
          <input type="text" id="Name" name="Name" placeholder='Enter your name' onChange={formik.handleChange} onBlur={formik.handleBlur} value ={formik.values.Name} className='border-3 p-[9px] rounded-[10px] w-[100%] mt-[10px] mb-[10px]'/>{formik.touched.Name && formik.errors.Name && (
            <div className='text-sm text-[red] mb-[10px]'>{formik.errors.Name}</div>
          )}   <br/>
          <label htmlFor='email'>Email</label><br/>
          <input type="email" id="email" name="email" placeholder='Enter your email' onChange={formik.handleChange} onBlur={formik.handleBlur} value ={formik.values.email} className='border-3 p-[9px] rounded-[10px] w-[100%] mt-[10px] mb-[10px]'/>{formik.touched.email && formik.errors.email && (
            <div className='text-sm text-[red] mb-[10px]'>{formik.errors.email}</div>
            )}<br/>
          <label htmlFor='message'>Your Message</label><br/>
          <input type="text" id="message" name="message" placeholder='Enter your Message' onChange={formik.handleChange} onBlur={formik.handleBlur} value ={formik.values.message} className='border-3 p-[9px] rounded-[10px] w-[100%] mt-[10px] mb-[10px] h-[15vh]'/>{formik.touched.message && formik.errors.message && (
            <div className='text-sm text-[red] mb-[1px]'>{formik.errors.message}</div>
            )}<br/>

          <button type="submit" className='text-[black] bg-[#55E6A5] border-1 border-#55E6A5 rounded-[10px] p-[10px] mt-[50px] mb-[20px] w-[30%]'>Submit</button>
        </form>
      </div>
     </div>
    </div>
  )
}

export default Contact

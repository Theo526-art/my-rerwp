import React from 'react'
import { useFormik } from 'formik'
import { Link } from 'react-router-dom'
const initialValues = {
  fname:"",
  lname:"",
  email:"",
  password:"",
  confirmPassword:""

}
const validate = (values) =>{
  const errors ={}

if(!values.fname){
  errors.fname = 'Required'
}
if(!values.lname){
  errors.lname = 'Required'
}
if(!values.email){
  errors.email = 'Required'
}else if(!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/i.test(values.email)){
 errors.email = 'invalid email format'
}
if(!values.password){
  errors.password = 'Required'
}else if (values.password.length < 8 ){
  errors.password = "inavlid password(password must be 8 characters long)"
}
if(!values.confirmPassword){
  errors.confirmPassword = 'Required'
}else if(values.confirmPassword !== values.password ){
  errors.confirmPassword = "password not match"
}
return errors
}
const Register = () => {
  const formik = useFormik({
    initialValues,
    validate,
    onSubmit: (values) => {
      console.log(values)
      alert('Form submitted')
    }
  })
  return (
    <div className='flex justify-center mt-[100px]'>
      <div className='bg-[#0E0E15] p-[20px] w-[400px] h-[100vh] rounded-[10%]'>
      <form onSubmit={formik.handleSubmit}>
      <h1 className="text-[#55E6A5] font-bold text-center text-[50px]">Logistic</h1>
      <input type="text" id="fname" name="fname" placeholder="enter your first name"onChange={formik.handleChange} onBlur = {formik.handleBlur} value = {formik.values.fname}className="border-2 border-[transparent] w-[80%] rounded-[10px] bg-[white] h-[5vh] m-[20px] p-[15px]"/>{formik.touched.fname && formik.errors.fname && (
        <div className = 'text-[red] text-sm'>{formik.errors.fname}</div>
      )}
      <input type="text" id="lname" name="lname" placeholder="enter your last name"onChange={formik.handleChange} onBlur = {formik.handleBlur} value = {formik.values.lname} className="border-2 border-[transparent] w-[80%] rounded-[10px] bg-[white] h-[5vh] m-[20px] p-[15px]"/>{formik.touched.lname && formik.errors.lname && (
        <div className = 'text-[red] text-sm'>{formik.errors.lname}</div>
      )}
      <input type="email" id="email" name="email" placeholder="enter your email" onChange={formik.handleChange} onBlur = {formik.handleBlur} value = {formik.values.email} className="border-2 border-[transparent] w-[80%] rounded-[10px] bg-[white] h-[5vh] m-[20px] p-[15px]"/>{formik.touched.email && formik.errors.email && (
        <div className = 'text-[red] text-sm'>{formik.errors.email}</div>
      )}
      <input type="password" id="password" name="password" placeholder="enter your password" onChange={formik.handleChange} onBlur = {formik.handleBlur} value = {formik.values.password} className="border-2 border-[transparent] w-[80%] rounded-[10px] bg-[white] h-[5vh] m-[20px] p-[15px]"/>{formik.touched.password && formik.errors.password && (
        <div className = 'text-[red] text-sm'>{formik.errors.password}</div>
      )}
      <input type="password" id="confirmPassword" name="confirmPassword" placeholder="confirm your password" onChange={formik.handleChange} onBlur = {formik.handleBlur} value = {formik.values.confirmPassword} className="border-2 border-[transparent] w-[80%] rounded-[10px] bg-[white] h-[5vh] m-[20px] p-[15px]"/>
      {formik.touched.confirmPassword && formik.errors.confirmPassword && (
        <div className = 'text-[red] text-sm'>{formik.errors.confirmPassword}</div>
      )}
      <br/>
      <button
              className='bg-[#55E6A5] rounded-[10px] h-[40px] w-[70%] hover:bg-emerald-200 cursor-pointer m-[21px]'
              type='submit'
            >
              Create Account
            </button>
      </form>
      </div>
    </div>
  )
}

export default Register

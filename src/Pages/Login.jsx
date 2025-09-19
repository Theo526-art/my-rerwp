import React from 'react'
import { useFormik } from 'formik'
import { Link } from 'react-router-dom'

const initialValues = {
  email: '',
  password: ''
}

const validate = (values) => {
  const errors = {}

  if (!values.email) {
    errors.email = 'Required'
  } else if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/i.test(values.email)) {
    errors.email = 'Invalid email format'
  }

  if (!values.password) {
    errors.password = 'Required'
  } else if (values.password.length < 8) {
    errors.password = 'Password must be at least 8 characters long'
  }

  return errors
}

function Login() {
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
      <div className='bg-[#55E6A5] p-[20px] w-[400px] h-[400px] rounded-2xl'>
        <form onSubmit={formik.handleSubmit}>
          <h1 className='mb-[50px] text-center text-xl font-bold'>Login</h1>

          <label htmlFor="email">Email</label><br />
          <input
            type="email"
            id="email"
            name="email"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.email}
            className='w-[350px] h-[50px] bg-white mb-[10px] rounded-2xl p-[10px]'
          />
          {formik.touched.email && formik.errors.email && (
            <div className="text-red-600 text-sm">{formik.errors.email}</div>
          )}

          <label htmlFor="password">Password</label><br />
          <input
            type="password"
            id="password"
            name="password"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.password}
            className='w-[350px] h-[50px] bg-white mb-[10px] rounded-2xl p-[10px]'
          />
          {formik.touched.password && formik.errors.password && (
            <div className="text-red-600 text-sm">{formik.errors.password}</div>
          )}

          <div className='flex justify-center mt-[40px]'>
            <button
              className='bg-white rounded-[10px] h-[50px] w-[150px] hover:bg-emerald-200 cursor-pointer'
              type='submit'
            >
              LOGIN
            </button>
          </div>
          <div><h1>if you are new here please register <Link to = "/Register">Register</Link></h1></div>
        </form>
      </div>
    </div>
  )
}

export default Login
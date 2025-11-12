import React, { useState } from 'react'

// FIX 1: Rename component to follow PascalCase
const Login = () => {

const[state,setState] = useState('Sign Up') 
const[email,setEmail] = useState('')
const[password,setPassword] = useState('')
const[name,setName] = useState('')

const onSubmitHandler = async (event) =>{
  event.preventDefault()
  // Add logic here to handle API calls for Login/Sign Up
  console.log('Form Submitted', {name, email, password, state})
}

  return (
    // FIX 2: Call the handler on form submission
    <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'>
      <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-zinc-600 text-sm shadow-lg'>
        <p className='text-2xl font-semibold'>{state === 'Sign Up' ? "Create Account" : "Login"}</p>
        
        {/* FIX 3: Update text from "book appointment" to "book consultation" */}
        <p>Please {state === 'Sign Up' ? "Sign up" : "log in"} to book a consultation</p>
        
        {
          state === "Sign Up" && <div className='w-full'>
          <p>Full Name</p>
          {/* FIX 4: Change onChange to set the value from e.target.value */}
          <input 
            className='border border-zinc-300 rounded w-full p-2 mt-1' 
            type='text' 
            onChange={(e)=> setName(e.target.value)} 
            value={name} 
            required
          />
        </div>
        }
        
        <div className='w-full'>
          <p>Email</p>
          {/* FIX 5: Change onChange to set the value from e.target.value */}
          <input 
            className='border border-zinc-300 rounded w-full p-2 mt-1' 
            type='email' 
            onChange={(e)=> setEmail(e.target.value)} 
            value={email} 
            required
          />
        </div>
        <div className='w-full'>
          <p>Password</p>
          {/* FIX 6: Change onChange to set the value from e.target.value */}
          <input 
            className='border border-zinc-300 rounded w-full p-2 mt-1' 
            type='password' 
            onChange={(e)=> setPassword(e.target.value)} 
            value={password} 
            required
          />
        </div>
        
        <button type='submit' className='bg-primary text-white w-full py-2 rounded-md text-base'>{state === 'Sign Up' ? "Create Account" : "Login"}</button>
        
        {
          state === "Sign Up"
          ? <p>Already have an account? <span onClick={()=>setState('Login')} className='text-primary underline cursor-pointer'> Login here</span></p>
          : <p>Create a new account? <span  onClick={()=>setState('Sign Up')} className='text-primary underline cursor-pointer'> Click here</span></p>
        }
      </div>

    </form>
  )
}

// FIX 7: Export the corrected component name
export default Login
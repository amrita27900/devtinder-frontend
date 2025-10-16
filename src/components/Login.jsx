/* eslint-disable no-unused-vars */
import React, { useState } from 'react'
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { addUser } from '../utils/userSlice';
import { useNavigate } from 'react-router-dom';
import { BASE_URL } from '../utils/constant';


const Login = () => {
    const [emailId, setEmailId]  =useState("");
    const [password, setPassword] = useState("  ")
    const dispatch = useDispatch()
    const navigate = useNavigate();
    const handleLogin =async() =>{
      try {
        console.log("emailId",emailId);
        console.log("password",password)
        const res = await axios.post(BASE_URL+"/login",
          { emailId,
            password}
        ,{withCredentials:true})
         console.log("res",res.data)
         dispatch(addUser(res.data))
         return navigate('/')
      } catch (error) {
        
        console.log(error)
      }

    }
  return (
    <div className='flex justify-center my-5'>
   <div className="card card-border bg-base-300 w-96 flex justify-center">
  <div className="card-body">
    <h2 className="card-title">Login</h2>
    <div>
       <fieldset className="fieldset my-2">
  <legend className="fieldset-legend">Email Id</legend>
  <input type="text" className="input" value={emailId} 
  placeholder="Type here"  onChange={(e)=>setEmailId(e.target.value)}/>
</fieldset>
 <fieldset className="fieldset my-2">
  <legend className="fieldset-legend">Password</legend>
  <input type="text" className="input" value={password} 
  placeholder="Type here"  onChange={(e)=>setPassword(e.target.value)}/>
</fieldset>
    </div>
    <div className="card-actions justify-center">
      <button className="btn btn-primary" onClick={handleLogin}>Login Now</button>
    </div>
  </div>
</div>
</div>
  )
}

export default Login

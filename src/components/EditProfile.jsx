/* eslint-disable no-unused-vars */
import React,{useState} from 'react'
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { addUser } from '../utils/userSlice';
import { useNavigate } from 'react-router-dom';
import { BASE_URL } from '../utils/constant';
import UserCard from './UserCard';


const EditProfile = ({user}) => {
    const [firstName, setFirstName]  =useState(user.firstName);
    const [lastName, setLastName]  =useState(user.lastName);
    const [about, setAbout]  =useState(user.about);
    const [gender, setGender]  =useState(user.gender);
    const dispatch = useDispatch()
   
   const saveProfile =async() =>{
    try {
        const res = await axios.patch(BASE_URL +"/profile/edit",{firstName, lastName, about, gender},{withCredentials:true});
        dispatch(addUser(res?.data?.data))
    } catch (error) {
        console.log("error of edit")
    }
   }

  return (
    <div>
          <div className='flex justify-center my-5'>
   <div className="card card-border bg-base-300 w-96 flex justify-center">
  <div className="card-body">
    <h2 className="card-title">Edit Profile</h2>
    <div>
       <fieldset className="fieldset my-2">
  <legend className="fieldset-legend">First name</legend>
  <input type="text" className="input" value={firstName} 
  placeholder="Type here"  onChange={(e)=>setFirstName(e.target.value)}/>
</fieldset>
 <fieldset className="fieldset my-2">
  <legend className="fieldset-legend">lastName</legend>
  <input type="text" className="input" value={lastName} 
  placeholder="Type here"  onChange={(e)=>setLastName(e.target.value)}/>
</fieldset>
<fieldset className="fieldset my-2">
  <legend className="fieldset-legend">About</legend>
  <input type="text" className="input" value={about} 
  placeholder="Type here"  onChange={(e)=>setAbout(e.target.value)}/>
</fieldset>
    </div>
    <div className="card-actions justify-center">
      <button className="btn btn-primary" onClick={saveProfile} >Save Now</button>
    </div>
  </div>
</div>
</div>
<UserCard className="flex" user={user} />
    </div>
  )
}

export default EditProfile

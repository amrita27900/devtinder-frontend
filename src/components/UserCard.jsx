import React from 'react'

const UserCard = ({user}) => {
    const {firstName, age ,gender,photoUrl, about } = user
  return (
    <div className="card bg-base-100 w-96 shadow-sm flex my-5 justify-center">
  <figure>
    <img
      src={photoUrl}
      alt="user photo" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{firstName}</h2>
    <p>{about}</p>
    {
     age&&gender&&<p>{age+ " ," +gender}</p>
    }
    <div className="card-actions justify-end">
       <button className="btn btn-primary">Ignore</button>

      <button className="btn btn-primary">Intrested</button>
    </div>
  </div>
</div>
  )
}

export default UserCard

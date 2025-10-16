import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { BASE_URL } from '../utils/constant';
import UserCard from './UserCard';

const Connection = () => {
  const [connections, setConnections] = useState([]);

  const fetchConnections = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/user/connections`, {
        withCredentials: true,
        headers: {
          'Cache-Control': 'no-cache',
          'Pragma': 'no-cache',
          'Expires': '0'
        }
      });
      const cleanData = (res.data.data || []).filter(Boolean); // 🧽 remove nulls
      setConnections(cleanData);
    } catch (error) {
      console.error('Error fetching connections:', error);
    }
  };

  useEffect(() => {
    fetchConnections();
  }, []);

  return (
    <div className='flex flex-col items-center'>
      <h1 className='text-xl font-bold mb-4'>Connections</h1>

      {connections.length > 0 ? (
        connections.map((user) => (
          <div key={user._id} className='border rounded p-4 m-2 w-1/3'>
            <h2 className='text-lg font-semibold'>
              {user.firstName} {user.lastName}
            </h2>
            <p className='text-sm text-gray-600'>{user.about}</p>
            {user.skills?.length > 0 && (
              <p className='text-sm text-gray-500'>
                Skills: {user.skills.join(', ')}
              </p>
            )}
          </div>
        ))
      ) : (
        <p>No connections found.</p>
      )}
    </div>
  );
};

export default Connection;

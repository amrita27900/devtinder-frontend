import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import EditProfile from "./EditProfile";
import axios from "axios";
import { addUser } from "../utils/userSlice";
import { BASE_URL } from "../utils/constant";

const Profile = () => {
  const dispatch = useDispatch();
  const user = useSelector((store) => store.user);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/profile`, {
          withCredentials: true, // 🔥 ensures cookie is sent
        });
        dispatch(addUser(res.data.user));
      } catch (error) {
        console.error("Error fetching user:", error);
      }
    };

    // Only fetch if user not already in store
    if (!user) fetchUser();
  }, [user, dispatch]);

  if (!user) {
    return <div className="text-center mt-10">Loading profile...</div>;
  }

  return (
    <div>
      <EditProfile user={user} />
    </div>
  );
};

export default Profile;

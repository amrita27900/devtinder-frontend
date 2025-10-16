/* eslint-disable no-unused-vars */
import React, { useEffect } from "react";
import { BASE_URL } from "../utils/constant";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addRequest } from "../utils/requestSlice";

const Requests = () => {
  const dispatch = useDispatch();
  const request = useSelector((store) => store.request);

  // ✅ Fetch received requests
  const fetchRequest = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/request/received", {
        withCredentials: true,
      });
      console.log("result", res.data);
      const cleanData = (res.data.data || []).filter(Boolean);
      dispatch(addRequest(cleanData));
    } catch (err) {
      console.error("Error fetching requests:", err);
    }
  };

  // ✅ Accept / Reject handler
  const reviewrequests = async (status, requestId) => {
    try {
      const res = await axios.post(
        `${BASE_URL}/request/review/${status}/${requestId}`,
        {},
        { withCredentials: true }
      );
      console.log("Review response:", res.data);

      // Refresh list after accept/reject
      fetchRequest();
    } catch (error) {
      console.error("Error reviewing request:", error);
    }
  };

  useEffect(() => {
    fetchRequest();
  }, []);

  return (
    <div>
      <div className="flex flex-col items-center">
        <h1 className="text-xl font-bold mb-4">Requests</h1>

        {request?.length > 0 ? (
          request.map((user) => (
            <div
              key={user._id}
              className="border rounded-lg p-4 m-2 w-1/3 flex flex-col items-center shadow-md hover:shadow-lg transition-all"
            >
              <h2 className="text-lg font-semibold text-gray-800">
                {user.fromUserId?.firstName} {user.fromUserId?.lastName}
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                {user.fromUserId?.about}
              </p>

              {user.fromUserId?.skills?.length > 0 && (
                <p className="text-sm text-gray-500 mt-1">
                  Skills: {user.fromUserId.skills.join(", ")}
                </p>
              )}

              <div className="mt-3 flex gap-3">
                <button
                  className="btn btn-error btn-sm"
                  onClick={() => reviewrequests("rejected", user._id)}
                >
                  Reject
                </button>
                <button
                  className="btn btn-success btn-sm"
                  onClick={() => reviewrequests("accepted", user._id)}
                >
                  Accept
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>No requests found.</p>
        )}
      </div>
    </div>
  );
};

export default Requests;

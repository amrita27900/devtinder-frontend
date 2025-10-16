// import React, { useState } from "react";
// import axios from "axios";
// import { BASE_URL } from '../utils/constant';

// const FileUpload = () => {
//     const [file, setFile] = useState(null);
//     const [uploadedFileName, setUploadedFileName] = useState(null);
//     const [uploading, setUploading] = useState(false);

//     const handlefilechange = (e) => {
//         setFile(e.target.files[0]);
//     }

//     const handleupload = async () => {
//         if(!file){
//             alert("Please select a file");
//             return;
//         }

//         const formData = new FormData();
//         formData.append("file", file);

//         try {
//             setUploading(true);
//             const res = await axios.post(`${BASE_URL}/upload`, formData, {
//                 headers: { "Content-Type": "multipart/form-data" },
//                 withCredentials: true,
//             });

//             setUploadedFileName(res.data.file.filename); // use filename for GridFS
//             alert("File uploaded successfully!");
//         } catch (error) {
//             console.error(error);
//             alert("Upload failed");
//         } finally {
//             setUploading(false);
//         }
//     }

//     const handleViewFile = () => {
//         if(!uploadedFileName) return;
//         window.open(`${BASE_URL}/files/${uploadedFileName}`, "_blank");
//     }

//     return (
//         <div>
//             <h2>File Upload</h2>
//             <input type="file" onChange={handlefilechange} />
//             <br/>
//             <button onClick={handleupload} disabled={uploading}>
//                 {uploading ? "Uploading..." : "Upload"}
//             </button>
//             { uploadedFileName && (
//                 <button onClick={handleViewFile}>View File</button>
//             )}
//         </div>
//     );
// }

// export default FileUpload;
import React, { useState } from "react";
import axios from "axios";
import { BASE_URL } from "../utils/constant";

const FileUpload = () => {
  const [file, setFile] = useState(null);
  const [uploadedFileId, setUploadedFileId] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setUploading(true);

      const res = await axios.post(`${BASE_URL}/upload`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });

      console.log("Upload response:", res.data);

      // ✅ Corrected backend response handling
      if (res.data && res.data.file && res.data.file._id) {
        setUploadedFileId(res.data.file._id);
        alert("File uploaded successfully ✅");
      } else {
        console.error("Unexpected upload response:", res.data);
        alert("Upload failed ❌ (no file ID returned)");
      }
    } catch (error) {
      console.error("Upload error:", error.response || error.message);
      alert("Upload failed ❌ Check console for details.");
    } finally {
      setUploading(false);
    }
  };

  const handleViewFile = () => {
    if (!uploadedFileId) {
      alert("No file to view. Please upload first.");
      return;
    }

    // ✅ Adjusted for your backend’s GET route
    window.open(`${BASE_URL}/files/${uploadedFileId}`, "_blank");
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
        Upload Your File
      </h2>

      <label className="block mb-4 cursor-pointer">
        <div className="px-4 py-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 transition-colors text-center">
          {file ? file.name : "Click or drag file to upload"}
        </div>
        <input type="file" onChange={handleFileChange} className="hidden" />
      </label>

      <div className="flex justify-center gap-4">
        <button
          onClick={handleUpload}
          disabled={uploading}
          className={`px-4 py-2 rounded-lg font-semibold text-white transition-colors ${
            uploading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-500 hover:bg-blue-600"
          }`}
        >
          {uploading ? "Uploading..." : "Upload"}
        </button>

        {uploadedFileId && (
          <button
            onClick={handleViewFile}
            className="px-4 py-2 rounded-lg font-semibold bg-green-500 text-white hover:bg-green-600 transition-colors"
          >
            View File
          </button>
        )}
        

      </div>
    </div>
  );
};

export default FileUpload;

// import React, { useState } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";

// const AddEmployeeForm = () => {
//   // State to hold form data
//   const [formData, setFormData] = useState({
//     name: "",
//     employee_id: "",
//     department: "",
//     designation: "",
//     project: "",
//     status: "",
//     type: ""
//   });

//   // Handle input/select changes
//   const handleChange = (e) => {
//   const { name, value } = e.target; // e.target must exist
//   setFormData({
//     ...formData,
//     [name]: value,
//   });
// };


//   // Handle form submit
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Form Data Submitted:", formData); // ✅ Print in console
//   };

//   return (
//     <div className="container mt-5">
//       <h1 className="text-center mb-3">Add Employee</h1>
//       <h4 className="mb-3">Personal & Job Details</h4>
//       <hr />

//       <form onSubmit={handleSubmit}>
//         <div className="row">
//           {/* Left Column: Personal Details */}
//           <div className="col-md-6">
//             <div className="mb-3 text-center">
//               <img
//                 src="/image/woman-with-long-brown-hair-pink-shirt_90220-2940.jpg"
//                 alt="Employee"
//                 className="rounded-circle"
//                 style={{ width: "120px", height: "120px", objectFit: "cover" }}
//               />
//             </div>

//             <div className="mb-3">
//               <label className="form-label">Name:</label>
//               <input
//                 type="text"
//                 name="name"
//                 value={formData.name}
//                  onChange={handleChange}
//                 className="form-control"
//                 placeholder="Enter name"
//               />
//             </div>

//             <div className="mb-3">
//               <label className="form-label">Employee ID:</label>
//               <input
//                 type="number"
//                 name="employee_id"
//                 value={formData.employee_id}
//                 onChange={handleChange}
//                 className="form-control"
//                 placeholder="Enter ID"
//               />
//             </div>

//             <div className="mb-3">
//               <label className="form-label">Department:</label>
//               <select
//                 name="department"
//                 value={formData.department}
//                 onChange={handleChange}
//                 className="form-select"
//               >
//                 <option value="">Select Department</option>
//                 <option>Design</option>
//                 <option>Development</option>
//                 <option>AI</option>
//               </select>
//             </div>

//             <div className="mb-3">
//               <label className="form-label">Designation:</label>
//               <select
//                 name="designation"
//                 value={formData.designation}
//                 onChange={handleChange}
//                 className="form-select"
//               >
//                 <option value="">Select Designation</option>
//                 <option value="Fullstack">Fullstack</option>
//                 <option value="UI/UX">UI/UX</option>
//                 <option value="Data Science">Data Science</option>
//               </select>
//             </div>
//           </div>

//           {/* Right Column: Job Details */}
//           <div className="col-md-6">
//             <div className="mb-3">
//               <label className="form-label">Project:</label>
//               <input
//                 type="text"
//                 name="project"
//                 value={formData.project}
//                 onChange={handleChange}
//                 className="form-control"
//                 placeholder="Enter Project"
//               />
//             </div>

//             <div className="mb-3">
//               <label className="form-label">Status:</label>
//               <select
//                 name="status"
//                 value={formData.status}
//                 onChange={handleChange}
//                 className="form-select"
//               >
//                 <option value="">Select Status</option>
//                 <option value="Pending">Pending</option>
//                 <option value="Process">Process</option>
//                 <option value="Complete">Complete</option>
//               </select>
//             </div>

//             <div className="mb-3">
//               <label className="form-label">Type:</label>
//               <select
//                 name="type"
//                 value={formData.type}
//                 onChange={handleChange}
//                 className="form-select"
//               >
//                 <option value="">Select Type</option>
//                 <option value="Office">Office</option>
//                 <option value="Remote">Remote</option>
//               </select>
//             </div>
//           </div>
//         </div>

//         {/* Submit Button */}
//         <div className="text-center mt-4">
//           <button type="submit" className="btn btn-primary px-5">
//             Add Employee
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default AddEmployeeForm;

import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const AddEmployeeForm: React.FC = () => {
  // state matches DB column names exactly
  const [formData, setFormData] = useState({
    name: "",
    employee_id: "",
    department: "",
    destination: "", // matches DB column
    project: "",
    status: "",
    type: "",
    image: "", // optional if you store image URL in DB
  });

  // Handle input/select changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5050/users/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.message || "Server Error");
      }

      const data = await response.json();
      console.log("Employee added:", data);
      alert("✅ Employee added successfully!");
      // reset form
      setFormData({
        name: "",
        employee_id: "",
        department: "",
        destination: "",
        project: "",
        status: "",
        type: "",
        image: "",
      });
    } catch (err: any) {
      console.error("Failed to add employee:", err.message);
      alert("❌ Failed to add employee: " + err.message);
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-3">Add Employee</h1>
      <h4 className="mb-3">Personal & Job Details</h4>
      <hr />

      <form onSubmit={handleSubmit}>
        <div className="row">
          {/* Left Column */}
          <div className="col-md-6">
            <div className="mb-3 text-center">
              <img
                src="/image/woman-with-long-brown-hair-pink-shirt_90220-2940.jpg"
                alt="Employee"
                className="rounded-circle"
                style={{ width: "120px", height: "120px", objectFit: "cover" }}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Name:</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-control"
                placeholder="Enter name"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Employee ID:</label>
              <input
                type="text"
                name="employee_id"
                value={formData.employee_id}
                onChange={handleChange}
                className="form-control"
                placeholder="Enter ID"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Department:</label>
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                className="form-select"
                required
              >
                <option value="">Select Department</option>
                <option value="Design">Design</option>
                <option value="Development">Development</option>
                <option value="AI">AI</option>
              </select>
            </div>
          </div>

          {/* Right Column */}
          <div className="col-md-6">
             <div className="mb-3">
              <label className="form-label">Destination:</label>
              <select
                name="destination"
                value={formData.destination}
                onChange={handleChange}
                className="form-select"
                required
              >
                <option value="">Select Destination</option>
                <option value="Fullstack">Fullstack</option>
                <option value="UI/UX">UI/UX</option>
                <option value="Data Science">Data Science</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Project:</label>
              <input
                type="text"
                name="project"
                value={formData.project}
                onChange={handleChange}
                className="form-control"
                placeholder="Enter Project"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Status:</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="form-select"
                required
              >
                <option value="">Select Status</option>
                <option value="Pending">Pending</option>
                <option value="Process">Process</option>
                <option value="Complete">Complete</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Type:</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="form-select"
                required
              >
                <option value="">Select Type</option>
                <option value="Office">Office</option>
                <option value="Remote">Remote</option>
              </select>
            </div>
          </div>
        </div>

        <div className="text-center mt-4">
          <button type="submit" className="btn btn-primary px-5">
            Add Employee
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddEmployeeForm;


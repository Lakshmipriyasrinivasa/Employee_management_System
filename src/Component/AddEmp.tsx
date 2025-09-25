// import React, { useState } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";

// const AddEmployeeForm: React.FC = () => {
//   // state matches DB column names exactly
//   const [formData, setFormData] = useState({
//     name: "",
//     employee_id: "",
//     department: "",
//     destination: "", // matches DB column
//     project: "",
//     status: "",
//     type: "",
//     image: "", // optional if you store image URL in DB
//   });

//   // Handle input/select changes
//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // Handle form submit
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       const response = await fetch("http://localhost:5050/users/add", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(formData),
//       });

//       if (!response.ok) {
//         const err = await response.json().catch(() => ({}));
//         throw new Error(err.message || "Server Error");
//       }

//       const data = await response.json();
//       console.log("Employee added:", data);
//       alert("✅ Employee added successfully!");
//       // reset form
//       setFormData({
//         name: "",
//         employee_id: "",
//         department: "",
//         destination: "",
//         project: "",
//         status: "",
//         type: "",
//         image: "",
//       });
//     } catch (err: any) {
//       console.error("Failed to add employee:", err.message);
//       alert("❌ Failed to add employee: " + err.message);
//     }
//   };

//   return (
//     <div className="container mt-5">
//       <h1 className="text-center mb-3">Add Employee</h1>
//       <h4 className="mb-3">Personal & Job Details</h4>
//       <hr />

//       <form onSubmit={handleSubmit}>
//         <div className="row">
//           {/* Left Column */}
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
//                 onChange={handleChange}
//                 className="form-control"
//                 placeholder="Enter name"
//                 required
//               />
//             </div>

//             <div className="mb-3">
//               <label className="form-label">Employee ID:</label>
//               <input
//                 type="text"
//                 name="employee_id"
//                 value={formData.employee_id}
//                 onChange={handleChange}
//                 className="form-control"
//                 placeholder="Enter ID"
//                 required
//               />
//             </div>

//             <div className="mb-3">
//               <label className="form-label">Department:</label>
//               <select
//                 name="department"
//                 value={formData.department}
//                 onChange={handleChange}
//                 className="form-select"
//                 required
//               >
//                 <option value="">Select Department</option>
//                 <option value="Design">Design</option>
//                 <option value="Development">Development</option>
//                 <option value="AI">AI</option>
//               </select>
//             </div>
//           </div>

//           {/* Right Column */}
//           <div className="col-md-6">
//              <div className="mb-3">
//               <label className="form-label">Destination:</label>
//               <select
//                 name="destination"
//                 value={formData.destination}
//                 onChange={handleChange}
//                 className="form-select"
//                 required
//               >
//                 <option value="">Select Destination</option>
//                 <option value="Fullstack">Fullstack</option>
//                 <option value="UI/UX">UI/UX</option>
//                 <option value="Data Science">Data Science</option>
//               </select>
//             </div>
//             <div className="mb-3">
//               <label className="form-label">Project:</label>
//               <input
//                 type="text"
//                 name="project"
//                 value={formData.project}
//                 onChange={handleChange}
//                 className="form-control"
//                 placeholder="Enter Project"
//                 required
//               />
//             </div>

//             <div className="mb-3">
//               <label className="form-label">Status:</label>
//               <select
//                 name="status"
//                 value={formData.status}
//                 onChange={handleChange}
//                 className="form-select"
//                 required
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
//                 required
//               >
//                 <option value="">Select Type</option>
//                 <option value="Office">Office</option>
//                 <option value="Remote">Remote</option>
//               </select>
//             </div>
//           </div>
//         </div>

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

// import React, { useEffect, useState } from "react";
// import { useNavigate, useParams, useLocation } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";

// const AddEmployeeForm: React.FC = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const isViewMode = location.pathname.includes("/view");

//   const [formData, setFormData] = useState({
//     name: "",
//     employee_id: "",
//     department: "",
//     destination: "",
//     project: "",
//     status: "",
//     type: "",
//     image: "",
//   });

//   // Fetch employee for edit/view
//   useEffect(() => {
//     if (id) {
//       fetch(`http://localhost:5050/users/${id}`)
//         .then((res) => res.json())
//         .then((data) => setFormData(data))
//         .catch((err) => console.error("Error fetching employee:", err));
//     }
//   }, [id]);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//   e.preventDefault();
//   if (isViewMode) return;

//   const url = id ? `http://localhost:5050/users/${id}` : "http://localhost:5050/users/add";
//   const method = id ? "PUT" : "POST";

//   try {
//     console.log("Submitting:", formData, "to", url, method);

//     const res = await fetch(url, {
//       method,
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(formData),
//     });

//     const data = await res.json().catch(() => ({}));
//     if (!res.ok) throw new Error(data.message || "Server Error");

//     alert(data.message || (id ? "Employee updated successfully!" : "Employee added successfully!"));
//     navigate("/employee");
//   } catch (err) {
//     console.error("Submit error:", err);
//     alert("Failed to submit: " + (err as Error).message);
//   }
// };

//   return (
//     <div className="container mt-5">
//       <h1 className="text-center mb-3">
//         {isViewMode ? "View Employee" : id ? "Edit Employee" : "Add Employee"}
//       </h1>
//       <form onSubmit={handleSubmit}>
//         <div className="row">
//           {/* Left Column */}
//           <div className="col-md-6 text-center">
//             <img
//               src={formData.image || "/image/woman-with-long-brown-hair-pink-shirt_90220-2940.jpg"}
//               alt="Employee"
//               className="rounded-circle mb-3"
//               style={{ width: "120px", height: "120px", objectFit: "cover" }}
//             />
//             <div className="mb-3">
//               <label className="form-label"><b>Name</b></label>
//               <input
//                 type="text"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 disabled={isViewMode}
//                 className="form-control"
//                 required
//               />
//             </div>
//             <div className="mb-3">
//               <label className="form-label"><b>Employee ID</b></label>
//               <input
//                 type="text"
//                 name="employee_id"
//                 value={formData.employee_id}
//                 onChange={handleChange}
//                 disabled={isViewMode}
//                 className="form-control"
//                 required
//               />
//             </div>
//             <div className="mb-3">
//               <label className="form-label"><b>Department</b></label>
//               <select
//                 name="department"
//                 value={formData.department}
//                 onChange={handleChange}
//                 disabled={isViewMode}
//                 className="form-select"
//                 required
//               >
//                 <option value="">Select Department</option>
//                 <option value="Design">Design</option>
//                 <option value="Development">Development</option>
//                 <option value="AI">AI</option>
//               </select>
//             </div>
//           </div>

//           {/* Right Column */}
//           <div className="col-md-6">
//             <div className="mb-3">
//               <label className="form-label"><b>Destination</b></label>
//               <select
//                 name="destination"
//                 value={formData.destination}
//                 onChange={handleChange}
//                 disabled={isViewMode}
//                 className="form-select"
//                 required
//               >
//                 <option value="">Select Destination</option>
//                 <option value="Fullstack">Fullstack</option>
//                 <option value="UI/UX">UI/UX</option>
//                 <option value="Data Science">Data Science</option>
//               </select>
//             </div>
//             <div className="mb-3">
//               <label className="form-label"><b>Project</b></label>
//               <input
//                 type="text"
//                 name="project"
//                 value={formData.project}
//                 onChange={handleChange}
//                 disabled={isViewMode}
//                 className="form-control"
//                 required
//               />
//             </div>
//             <div className="mb-3">
//               <label className="form-label"><b>Status</b></label>
//               <select
//                 name="status"
//                 value={formData.status}
//                 onChange={handleChange}
//                 disabled={isViewMode}
//                 className="form-select"
//                 required
//               >
//                 <option value="">Select Status</option>
//                 <option value="Pending">Pending</option>
//                 <option value="Process">Process</option>
//                 <option value="Complete">Complete</option>
//               </select>
//             </div>
//             <div className="mb-3">
//               <label className="form-label"><b>Type</b></label>
//               <select
//                 name="type"
//                 value={formData.type}
//                 onChange={handleChange}
//                 disabled={isViewMode}
//                 className="form-select"
//                 required
//               >
//                 <option value="">Select Type</option>
//                 <option value="Office">Office</option>
//                 <option value="Remote">Remote</option>
//               </select>
//             </div>
//           </div>
//         </div>

//         {!isViewMode && (
//           <div className="text-center mt-4">
//             <button type="submit" className="btn btn-primary px-5">
//               {id ? "Update Employee" : "Add Employee"}
//             </button>
//           </div>
//         )}
//       </form>
//     </div>
//   );
// };

// export default AddEmployeeForm;

// import React, { useEffect, useState } from "react";
// import { useNavigate, useParams, useLocation } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";

// interface Employee {
//   name: string;
//   employee_id: string;
//   department: string;
//   designation: string;
//   project: string;
//   status: string;
//   type: string;
//   image_url: string; // now URL instead of File
// }

// const AddEmployeeForm: React.FC = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const isViewMode = location.pathname.includes("/view");

//   const [formData, setFormData] = useState<Employee>({
//     name: "",
//     employee_id: "",
//     department: "",
//     designation: "",
//     project: "",
//     status: "",
//     type: "",
//     image_url: "",
//   });

//   // Fetch employee if editing
//   useEffect(() => {
//     if (id) {
//       fetch(`http://localhost:5050/users/${id}`)
//         .then((res) => res.json())
//         .then((data) => setFormData(data))
//         .catch((err) => console.error("Fetch error:", err));
//     }
//   }, [id]);

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
//   ) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (isViewMode) return;

//     const url = id
//       ? `http://localhost:5050/users/${id}`
//       : "http://localhost:5050/users/add";
//     const method = id ? "PUT" : "POST";

//     try {
//       const res = await fetch(url, {
//         method,
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formData),
//       });
//       const data = await res.json();
//       if (!res.ok) throw new Error(data.message || "Server Error");
//       alert(data.message);
//       navigate("/employee");
//     } catch (err) {
//       console.error(err);
//       alert("Submit failed: " + (err as Error).message);
//     }
//   };

//   return (
//     <div className="container mt-5">
//       <h1 className="text-center mb-3">
//         {isViewMode ? "View Employee" : id ? "Edit Employee" : "Add Employee"}
//       </h1>
//       <form onSubmit={handleSubmit}>
//         <div className="row">
//           <div className="col-md-6">
//             {/* Show image preview */}
//       <div className="mb-3">
//   <label className="form-label"><b>Image</b></label>
//   {!isViewMode ? (
//     // Edit/Add mode: URL input
//     <input
//       type="url"
//       name="image_url"
//       value={formData.image_url}
//       onChange={handleChange}
//       placeholder="Enter Image URL"
//       className="form-control mb-3"
//     />
//   ) : (
//     // View mode: only display the image
//     formData.image_url && (
//       <div className="text-center mb-3">
//         <img
//           src={formData.image_url}
//           alt="Employee"
//           className="rounded-circle"
//           style={{ width: "120px", height: "120px", objectFit: "cover" }}
//         />
//       </div>
//     )
//   )}
// </div>

//             <div className="mb-3">
//               <label className="form-label">
//                 <b>Name</b>
//               </label>
//               <input
//                 type="text"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 disabled={isViewMode}
//                 className="form-control"
//                 required
//               />
//             </div>
//             <div className="mb-3">
//               <label className="form-label">
//                 <b>Employee ID</b>
//               </label>
//               <input
//                 type="text"
//                 name="employee_id"
//                 value={formData.employee_id}
//                 onChange={handleChange}
//                 disabled={isViewMode}
//                 className="form-control"
//                 required
//               />
//             </div>
//             <div className="mb-3">
//               <label className="form-label">
//                 <b>Department</b>
//               </label>
//               <select
//                 name="department"
//                 value={formData.department}
//                 onChange={handleChange}
//                 disabled={isViewMode}
//                 className="form-select"
//                 required
//               >
//                 <option value="">Select Department</option>
//                 <option value="HR">HR</option>
//                 <option value="IT">IT</option>
//                 <option value="finance">finance</option>
//               </select>
//             </div>
//           </div>

//           <div className="col-md-6">
//             <div className="mb-3">
//               <label className="form-label">
//                 <b>Destination</b>
//               </label>
//               <select
//                 name="designation"
//                 value={formData.designation}
//                 onChange={handleChange}
//                 disabled={isViewMode}
//                 className="form-select"
//                 required
//               >
//                 <option value="">Select Designation</option>
//                 <option value="Design">Design</option>
//                 <option value="Developer">Developer</option>
//                 <option value="Designer">Designer</option>
//               </select>
//             </div>
//             <div className="mb-3">
//               <label className="form-label">
//                 <b>Project</b>
//               </label>
//               <input
//                 type="text"
//                 name="project"
//                 value={formData.project}
//                 onChange={handleChange}
//                 disabled={isViewMode}
//                 className="form-control"
//                 required
//               />
//             </div>
//             <div className="mb-3">
//               <label className="form-label">
//                 <b>Status</b>
//               </label>
//               <select
//                 name="status"
//                 value={formData.status}
//                 onChange={handleChange}
//                 disabled={isViewMode}
//                 className="form-select"
//                 required
//               >
//                 <option value="">Select Status</option>
//                 <option value="Pending">Pending</option>
//                 <option value="Process">Process</option>
//                 <option value="Complete">Complete</option>
//               </select>
//             </div>
//             <div className="mb-3">
//               <label className="form-label">
//                 <b>Type</b>
//               </label>
//               <select
//                 name="type"
//                 value={formData.type}
//                 onChange={handleChange}
//                 disabled={isViewMode}
//                 className="form-select"
//                 required
//               >
//                 <option value="">Select Type</option>
//                 <option value="Office">Office</option>
//                 <option value="Remote">Remote</option>
//               </select>
//             </div>
//           </div>
//         </div>

//         {!isViewMode && (
//           <div className="text-center mt-4">
//             <button type="submit" className="btn btn-primary px-5">
//               {id ? "Update Employee" : "Add Employee"}
//             </button>
//           </div>
//         )}
//       </form>
//     </div>
//   );
// };

// export default AddEmployeeForm;
import React, { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

interface Employee {
  name: string;
  employee_id: string;
  department: string;
  designation: string;
  project: string;
  status: string;
  type: string;
  image_url: string; // now URL instead of File
}

const AddEmployeeForm: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const isViewMode = location.pathname.includes("/view");

  const [formData, setFormData] = useState<Employee>({
    name: "",
    employee_id: "",
    department: "",
    designation: "",
    project: "",
    status: "",
    type: "",
    image_url: "",
  });

  // Fetch employee if editing
  useEffect(() => {
    if (id) {
      fetch(`http://localhost:5050/users/${id}`)
        .then((res) => res.json())
        .then((data) => setFormData(data))
        .catch((err) => console.error("Fetch error:", err));
    }
  }, [id]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isViewMode) return;

    const url = id
      ? `http://localhost:5050/users/${id}`
      : "http://localhost:5050/users/add";
    const method = id ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Server Error");
      alert(data.message);
      navigate("/employee");
    } catch (err) {
      console.error(err);
      alert("Submit failed: " + (err as Error).message);
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-3">
        {isViewMode ? "View Employee" : id ? "Edit Employee" : "Add Employee"}
      </h1>
      <form onSubmit={handleSubmit}>
        <div className="row">
          {/* Left Column */}
          <div className="col-md-6">
            <div className="mb-3">
              <label className="form-label"><b>Image</b></label>
              {!isViewMode ? (
                <input
                  type="url"
                  name="image_url"
                  value={formData.image_url}
                  onChange={handleChange}
                  placeholder="Enter Image URL"
                  className="form-control mb-3"
                />
              ) : (
                formData.image_url && (
                  <div className="text-center mb-3">
                    <img
                      src={formData.image_url}
                      alt="Employee"
                      className="rounded-circle"
                      style={{ width: "120px", height: "120px", objectFit: "cover" }}
                    />
                  </div>
                )
              )}
            </div>

            <div className="mb-3">
              <label className="form-label"><b>Name</b></label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                disabled={isViewMode}
                className="form-control"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label"><b>Employee ID</b></label>
              <input
                type="text"
                name="employee_id"
                value={formData.employee_id}
                onChange={handleChange}
                disabled={isViewMode}
                className="form-control"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label"><b>Department</b></label>
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                disabled={isViewMode}
                className="form-select"
                required
              >
                <option value="">Select Department</option>
                <option value="HR">HR</option>
                <option value="IT">IT</option>
                <option value="Finance">Finance</option>
              </select>
            </div>
          </div>

          {/* Right Column */}
          <div className="col-md-6">
            <div className="mb-3">
              <label className="form-label"><b>Designation</b></label>
              <select
                name="designation"
                value={formData.designation}
                onChange={handleChange}
                disabled={isViewMode}
                className="form-select"
                required
              >
                <option value="">Select Designation</option>
                <option value="Developer">Developer</option>
                <option value="Designer">Designer</option>
                <option value="Manager">Manager</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label"><b>Project</b></label>
              <input
                type="text"
                name="project"
                value={formData.project}
                onChange={handleChange}
                disabled={isViewMode}
                className="form-control"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label"><b>Status</b></label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                disabled={isViewMode}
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
              <label className="form-label"><b>Type</b></label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                disabled={isViewMode}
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

        {!isViewMode && (
          <div className="text-center mt-4">
            <button type="submit" className="btn btn-primary px-5">
              {id ? "Update Employee" : "Add Employee"}
            </button>
          </div>
        )}
      </form>
    </div>
  );
};

export default AddEmployeeForm;

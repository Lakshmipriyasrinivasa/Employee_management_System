// import React, { useState, useEffect } from "react";

// const Header = () => {
//   const [employees, setEmployees] = useState([]);

//   useEffect(() => {
//     fetch("http://localhost:5050/users/")
//       .then((res) => {
//         if (!res.ok) {
//           throw new Error("Network response was not ok " + res.statusText);
//         }
//         return res.json();
//       })
//       .then((data) => setEmployees(data))
//       .catch((err) => console.error("Error fetching employees:", err));
//   }, []);

//   return (
//     <div className="container-fluid pt-4">
//       <div className="row p-3 d-flex justify-content-between align-items-center">
//         <div className="left col d-flex">
//           <h1 className="text-info">Employee</h1>
//         </div>
//         <div className="right col d-flex">
//           <input
//             type="text"
//             placeholder="Search"
//             className="border rounded px-3 py-2 me-2"
//           />
//           <button className="bg-blue text-dark px-4 py-2 rounded">
//             + Add New Employee
//           </button>
//         </div>
//       </div>

//       {/* Table */}
//       <div className="table border rounded-lg overflow-hidden mt-3">
//         <table className="w-full text-left">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="border p-3">Employee Name</th>
//               <th className="border p-3">Employee ID</th>
//               <th className="border p-3">Department</th>
//               <th className="border p-3">Designation</th>
//               <th className="border p-3">Project</th>
//               <th className="border p-3">Type</th>
//               <th className="border p-3">Status</th>
//               <th className="border p-3">Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {employees.length === 0 ? (
//               <tr>
//                 <td colSpan={8} className="datas text-center p-6">
//                   No records found
//                 </td>
//               </tr>
//             ) : (
//               employees.map((emp) => (
//                 <tr key={emp.id} className="border-t">
//                   <td className="p-3">{emp.name}</td>
//                   <td className="p-3">{emp.employee_Id}</td>
//                   <td className="p-3">{emp.department}</td>
//                   <td className="p-3">{emp.destination}</td>
//                   <td className="p-3">{emp.project}</td>
//                   <td className="p-3">{emp.type}</td>
//                   <td className="p-3">{emp.status}</td>
//                   <td className="p-3">Edit | Delete</td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Header;



const Header = () => {

  return (
    <>
      <div className=" row p-3 border">
      <div className="col">
          <h4 className="text-primary">RS_TECH</h4>
      </div>
        <div className="col algn">
          <span className="px-2 fs-5 ">
            <i class="bi bi-gear"></i>
          </span>
          <span className="px-2 fs-5">
            <i class="bi bi-bell-fill"></i>
          </span>
          <img
            className="avatar"
            src="https://png.pngtree.com/png-clipart/20230927/original/pngtree-man-avatar-image-for-profile-png-image_13001877.png"
          ></img>
        </div>
      </div>
    
    </>


  );
};

export default Header;

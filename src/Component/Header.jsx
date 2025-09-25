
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
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await fetch("http://localhost:5050/users/");
        if (!res.ok) {
          throw new Error("Network response was not ok: " + res.statusText);
        }
        const data = await res.json();

        // Ensure data is an array
        if (Array.isArray(data)) {
          setEmployees(data);
        } else if (Array.isArray(data.users)) {
          // In case backend wraps users in an object
          setEmployees(data.users);
        } else {
          console.warn("Unexpected data format:", data);
          setEmployees([]);
        }
      } catch (err) {
        console.error("Error fetching employees:", err);
        setEmployees([]);
      }
    };

    fetchEmployees();
  }, []);

  return (
    <div className="container-fluid pt-4">
      <div className="row p-3 d-flex justify-content-between align-items-center">
        <div className="left col d-flex">
          <h1 className="text-info">Employee</h1>
        </div>
        <div className="right col d-flex">
          <input
            type="text"
            placeholder="Search"
            className="border rounded px-3 py-2 me-2"
          />
          <button onClick={() => navigate("/addemp")}>+ Add New Employee</button>
        </div>
      </div>

      {/* Table */}
      <div className="table border rounded-lg overflow-hidden mt-3">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr> 
              <th className="border p-3 py-3">Employee Name</th>
              <th className="border p-3 py-3">Employee ID</th>
              <th className="border p-3 py-3 ">Department</th>
              <th className="border p-3 py-3">Designation</th>
              <th className="border p-3 py-3">Project</th>
              <th className="border p-3 py-3">Type</th>
              <th className="border p-3 py-3">Status</th>
 <td className="p-3 flex items-center gap-2">
  <button
    onClick={() => alert(`Viewing details for ${emp.name}`)}
    title="View"
    style={{
      cursor: "pointer",
      background: "none",
      border: "none",
      padding: 0,
      display: "inline-flex",
      alignItems: "center",
    }}
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="feather feather-eye"
      width="20"
      height="20"
      viewBox="0 0 24 24"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  </button>
  Edit | Delete
</td>

            </tr>
          </thead>
          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td colSpan={8} className="datas text-center p-6">
                  No records found
                </td>
              </tr>
            ) : (
              Array.isArray(employees) &&
              employees.map((emp) => (
                <tr key={emp.id || emp.employee_Id} className="border-t">
                  <td className="p-3">{emp.name}</td>
                  <td className="p-3">{emp.employee_id}</td>
                  <td className="p-3">{emp.department}</td>
                  <td className="p-3">{emp.destination}</td>
                  <td className="p-3">{emp.project}</td>
                  <td className="p-3">{emp.type}</td>
                  <td className="p-3">{emp.status}</td>
                  <td className="p-3">Edit | Delete</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Header;

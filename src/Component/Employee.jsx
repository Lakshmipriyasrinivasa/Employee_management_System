import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Employee = () => {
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

        if (Array.isArray(data)) {
          setEmployees(data);
        } else if (Array.isArray(data.users)) {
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

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this employee?");
    if (!confirmed) return;

    try {
      const res = await fetch(`http://localhost:5050/users/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");

      setEmployees(employees.filter(emp => emp.id !== id));
      alert("Employee deleted successfully");
    } catch (err) {
      console.error("Delete error:", err);
      alert("Error deleting employee");
    }
  };

  return (
    <div>
      <div className="container-fluid pt-4">
        <div className="row d-flex justify-content-between align-items-center">
          <div className="left col d-flex">
            <h3 className="text-info">Employee</h3>
          </div>
          <div className="right col d-flex justify-content-end gap-3">
            <input
              type="text"
              placeholder="Search"
              className="border rounded"
            />
            <button onClick={() => navigate("/addemp")}>+ Add</button>
          </div>
        </div>

        {/* Table */}
        <div className=''>
          <div className="table w-full rounded-lg overflow-x-auto mt-3">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border p-3 py-3">Employee Name</th>
                  <th className="border p-3 py-3">Employee ID</th>
                  <th className="border p-3 py-3 ">Department</th>
                  <th className="border p-3 py-3">Designation</th>
                  <th className="border p-3 py-3">Project</th>
                  <th className="border p-3 py-3">Type</th>
                  <th className="border p-3 py-3">Status</th>
                  <th className="border p-3 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="datas text-center py-5">
                      No records found
                    </td>
                  </tr>
                ) : (
                  Array.isArray(employees) &&
                  employees.map((emp) => (
                    <tr key={emp.id || emp.employee_Id} className="border-t">
                      <td className="p-3 flex items-center gap-3">
                        <img
                          src={emp.image_url || "/default-profile.png"}
                          alt={emp.name}
                          style={{ width: 40, height: 40, borderRadius: "50%", objectFit: "cover" }}
                        />
                        <span>{emp.name}</span>
                      </td>
                      <td className="p-3">{emp.employee_id}</td>
                      <td className="p-3">{emp.department}</td>
                      <td className="p-3">{emp.designation}</td>
                      <td className="p-3">{emp.project}</td>
                      <td className="p-3">{emp.type}</td>
                      <td className="p-3">{emp.status}</td>
                      <td className="p-3 flex items-center gap-2">
                        <td>
                         <button className="btn btn-sm"
                          title="View"
                          style={{
                            cursor: "pointer",
                            background: "none",
                            border: "none",
                            padding: 0,
                            display: "inline-flex",
                            alignItems: "center",
                          }}
                          onClick={() => navigate(`/addemp/${emp.id}/view`)}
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

                        {/* Edit button */}
                        <button className="btn btn-sm" onClick={() => navigate(`/addemp/${emp.id}`)}>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
                            fill="currentColor"
                            className="bi bi-pencil"
                            viewBox="0 0 16 16"
                          >
                            <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325" />
                          </svg>
                        </button>

                        {/* Delete button */}
                        <button className="btn btn-sm" onClick={() => handleDelete(emp.id)}>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
                            fill="currentColor"
                            className="bi bi-trash"
                            viewBox="0 0 16 16"
                          >
                            <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z" />
                            <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z" />
                          </svg>
                        </button>
                        </td>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Employee;


import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Employee from "./Component/Employee";
import AddEmp from "./Component/AddEmp";
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout as the parent */}
        <Route path="/" element={<Layout />}>
          {/* Default page (Dashboard → Employee page) */}
          <Route index element={<Employee />} />

          {/* Other child pages */}
          <Route path="employee" element={<Employee />} />
          <Route path="addemp" element={<AddEmp />} />
               {/* <Route path="/" element={<Employee />} /> */}
        {/* <Route path="/addemp" element={<AddEmployeeForm />} /> */}
        <Route path="/addemp/:id" element={<AddEmp />} />
        <Route path="/addemp/:id/view" element={<AddEmp />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

import React from 'react'
import './App.css';
import Layout from './Layout'
import Employee from './Pages/Employee'
import AddEmp from "./Component/AddEmp"
import Menu from  './Component/Menu'
import { BrowserRouter, Routes, Route } from "react-router-dom";
const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
          <Route path='/' element={<Layout />} />
          <Route path='/employee' element={<Employee />} />
           <Route path='/addemp' element={<AddEmp />} />
          {/* <Route path='/' element={<Layout />} /> */}

      </Routes>
      
      
      </BrowserRouter>
     
    </div>
  )
}

export default App

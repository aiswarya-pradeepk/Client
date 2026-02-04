import React from "react";
import { Route, Routes } from "react-router";
import District from "../Admin/Components/Pages/District/District";
import AdminDashboard from "../Admin/Components/Pages/AdminDasboard/AdminDashboard";


const AdminRoutes =() => {
    return(
        <>
        
        <div>
            <Routes>
                <Route path="district" element={<District/>}></Route>
                 <Route path="/" element={<AdminDashboard/>}></Route> 
                
            </Routes>
            </div>
            </>
    )
}

export default AdminRoutes
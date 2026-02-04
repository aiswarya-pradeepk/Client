import React from "react";
import { Route, Routes } from "react-router";
import GuestLayout from "../Guest/GuestLayout/GuestLayout";
import BasicLayout from "../Basics/BasicLayout/BasicLayout";
import AdminLayout from "../Admin/Components/AdminLayout/AdminLayout";
import Userlayout from "../User/Userlayout/Userlayout";


const GlobalRoutes =() => {
    return (
        <>
        <div>
            <Routes>
                <Route path="guest/*" element={<GuestLayout/>}></Route>
                <Route path="basic/*" element={<BasicLayout/>}></Route>
                <Route path="admin/*" element={<AdminLayout/>}></Route>
                <Route path="user/*" element={<Userlayout/>}></Route>
            </Routes>
        </div>
        </>
    )
}

export default GlobalRoutes
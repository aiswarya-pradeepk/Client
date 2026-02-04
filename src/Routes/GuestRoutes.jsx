import React from "react";
import { Route, Routes } from "react-router";
import Login from "../Guest/Pages/Login/Login";
import Registration from "../Guest/Pages/Registration/Reg";


const GuestRoutes =() => {
    return (
        <>
        <div>
            <Routes>
                <Route path="login" element={<Login/>}></Route>
                <Route path="registration" element={<Registration/>}></Route>
            </Routes>
        </div>
        </>
    )
}
export default GuestRoutes
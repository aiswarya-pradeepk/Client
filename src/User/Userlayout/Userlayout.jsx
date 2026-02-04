import React from "react";
import Navbar from "../Components/Navbar/Navbar";
import Userdashboard from "../Pages/Userdashboard/Userdashboard";
import UserRoutes from "../../Routes/UserRoutes";
const Userlayout =() => {
    return (
        <>
        <div>
            <div><Navbar/></div>
            <div><Userdashboard/></div>
            <div><UserRoutes/></div>
        </div>
        </>
    )
}

export default Userlayout
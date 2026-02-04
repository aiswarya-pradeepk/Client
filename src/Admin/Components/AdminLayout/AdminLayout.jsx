import React from "react";
import AdminRoutes from "../../../Routes/AdminRoutes";
import { Link } from "react-router";
import Navbar from "../Navbar/Navbar";
import Sidebar from "../Sidebar/Sidebar";
import styles from "./AdminLayout.module.css"
const AdminLayout =() => {
    return (
        <>
        
        <div>
             <div><Navbar/></div>
             <div className={styles.main}>
             <div><Sidebar/></div>
            <div><AdminRoutes/></div>
            </div>
             </div>
                </>
    )
}

export default AdminLayout
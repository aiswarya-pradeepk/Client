import React from "react";
import styles from "./Navbar.module.css"

const Navbar =() => {
    return (
        <>
        <div className={styles.container}>
            
            <div className={styles.cast}>GlucoForecast</div>
            
            <div ><input type="text" placeholder="Search.." className={styles.input}/></div>
            
            </div>
           
            
            </>
    )
}

export default Navbar
import React from "react";
import styles from "./Sidebar.module.css"
import { Link } from "react-router";
const Sidebar =() => {
    return(
        <>
        <div>
            <div className={styles.container}> 
                <div className={styles.item}><Link to="/admin/" className={styles.item1}>Home</Link></div>
                <div className={styles.item}><Link to='/admin/district' className={styles.item1} >District</Link></div>
                <div className={styles.item}><Link className={styles.item1}>Disease Prediction</Link></div>
                <div className={styles.item}><Link className={styles.item1}>Datasets</Link></div>
                <div className={styles.item}><Link className={styles.item1}>Model Information</Link></div>
                <div className={styles.item}><Link className={styles.item1}>Reports</Link></div>
                <div className={styles.item}><Link className={styles.item1}>Settings</Link></div>
                
            </div>
            
            
            </div>
            </>
    )
}

export default Sidebar
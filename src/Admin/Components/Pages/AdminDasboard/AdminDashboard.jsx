import React from "react";
import styles from "./AdminDashboard.module.css"

const AdminDashboard =() => {
    return(
        <>
        <div >
            <div className={styles.head}>
            <div className={styles.mainhead}>Dashboard</div>
            
            <div className={styles.subhead}>Welcome!!</div>

        <div className={styles.mainn}>
            <div className={styles.main1}>
                <div className={styles.element}>
                    <p className={styles.element1}>Total users</p>
                    <span className={styles.span}>0</span>
                </div>

                 <div className={styles.element}>
                    <p className={styles.element1}>Total predictions</p>
                    <span className={styles.span}>0</span>
                </div>

                 <div className={styles.element}>
                    <p className={styles.element1}>High Risk Cases</p>
                    <span className={styles.span}>0</span>
                </div>

                 <div className={styles.element}>
                    <p className={styles.element1}>Reviewed by Doctors</p>
                    <span className={styles.span}>0</span>
                </div>
            </div>
            </div>
            </div>
            </div>
            </>
    )
}

export default AdminDashboard
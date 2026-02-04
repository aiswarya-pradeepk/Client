import React from "react";
import styles from "./Reg.module.css"
const Registration =() => {
    return(
        <>
        <div className={styles.mainn}> 
          <div className={styles.border}>
            <div className={styles.name}> Name<input type="text" className={styles.input}></input></div>
            <div className={styles.name}>Address<input type="address" className={styles.add}></input></div>
            <div className={styles.name}>DOB <input type="date" className={styles.dob}/></div>
            <div className={styles.name}>Email <input type="email" className={styles.email}/></div>
            <div className={styles.name}> Username <input type="text" className={styles.uname}/></div>
            <div className={styles.name}>Password <input type="password" className={styles.password}/></div>
            <div className={styles.name}>Confirm Password <input type="password" className={styles.confirm} /></div>
            <div className={styles.name}><input type="checkbox"></input>I Hereby Agree To The Terms&Conditions</div>
            <div><button type="registration" className={styles.button}>Register</button></div>
          </div>
          </div>

        </>
    )
}
export default Registration
import React from "react";
import styles from "./Navbar.module.css"
const Navbar =() => {
    return (
        <>
        <div className={styles.mainborder}>
  <div className={styles.navbar}>
    <div className={styles.logo}>GlucoForecast</div>

    <div className={styles.navmain}>
      <button className={styles.navBtn}>Dashboard</button>
      <button className={styles.navBtn}>New Check</button>
      <button className={styles.navBtn}>History</button>
      <div className={styles.profileCircle}>A</div>
    </div>
  </div>
</div>

        </>
    )
}

export default Navbar
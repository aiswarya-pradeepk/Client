import React from "react";
import styles from "./Navbar.module.css"
import { Link } from "react-router";

const Navbar =() => {
    return (
        <>
        <div className={styles.mainborder}>
  <div className={styles.navbar}>
    <div className={styles.logo}>GlucoForecast</div>

    <div className={styles.navmain}>
      <Link to="/guest/login" className={styles.navlink}>Login</Link>
      <Link to="/guest/registration" className={styles.navlinkPrimary}>
        Registration
      </Link>
    </div>
  </div>
</div>

            </>
    )
}

export default Navbar
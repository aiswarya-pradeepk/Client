import React from "react";
import styles from "./District.module.css"
const District =() => {
    return(
        <>
        <div>
            <div className={styles.main}>
            <div className={styles.head}>District</div>
            <div className={styles.mainhead}>District Name <input type="text" className={styles.input}></input></div>
            <div className={styles.btmain}>
            <div><button type="submit" className={styles.button}>submit</button></div>
            <div><button type="cancel" className={styles.button}>Cancel</button></div>
            </div>
            </div>

            <div className={styles.second}>
  <div className={styles.s1}>Sl.No</div>
  <div className={styles.s1}>District Name</div>
  <div className={styles.s1}>Action</div>
</div>

<div className={styles.row}>
  <div className={styles.s1}></div>
  <div className={styles.s1}></div>
  <div className={styles.s1}><button type="delete" className={styles.button}>Edit</button><button className={styles.button}>delete</button>
</div>
</div>

<div className={styles.row}>
  <div className={styles.s1}></div>
  <div className={styles.s1}></div>
  <div className={styles.s1}><button type="delete" className={styles.button}>Edit</button><button className={styles.button}>delete</button></div>
</div>
</div>
                
           
            </>
    )
}
export default District
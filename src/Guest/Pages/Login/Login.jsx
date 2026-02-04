import React from "react";
import styles from "./Login.module.css"
import image from "../../../assets/purple.jpg"
const Login =() => {
  return (
    <>
      {/* {/* <div className={styles.main}>
      <div><input type="text" className={styles.inp} placeholder="enter your email"></input>  </div>
      <div><input type="password" className={styles.inp} placeholder="enter password"></input>  </div> 
      <div className={styles.button}><button type="submit">Login</button></div> 
      </div> }
      <div className={styles.bg}>
<div className={styles.mainhead}>
{/* <div > <img src={image} className={styles.img} /></div> }

<div className={styles.border}>
  <div className={`${styles.head} ${styles.name}`}>Login</div>
  <div className={styles.name}>Email <input type="text" className={styles.input}  /></div>
  <div className={styles.name}>Password <input type="password" className={styles.pass} /></div>
  <div className={styles.mainclss}>
  <div className={styles.button}><button type="submit" className={styles.submit}>Submit</button>
  <button type="submit" className={styles.cancel}>Cancel</button></div>
  </div>
</div></div></div> */}
<div className={styles.bg}>
  <div className={styles.mainhead}>
    <div className={styles.card}>

      <div ></div>
      <h2 className={styles.head}>GlucoForecast</h2>
      

      <div className={styles.field}>
        <label>Email</label>
        <input
          type="email"
          className={styles.input}
          placeholder="doctor@hospital.com"
        />
      </div>

      <div className={styles.field}>
        <label>Password</label>
        <input
          type="password"
          className={styles.input}
          placeholder="••••••••"
        />
      </div>

      <div className={styles.forgot}>
        <a href="#">Forgot password?</a>
      </div>

      <button className={styles.submit}>Login</button>

      

    </div>
  </div>
</div>




    </>
  )
}

export default Login

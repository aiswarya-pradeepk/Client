import React from "react";
import { Link } from "react-router";
import BasicRoutes from "../../Routes/BasicRoutes";

const BasicLayout =() => {
    return (
        <>
        <div>
           <div><Link to='/basic/usestate'>UseState</Link></div>
            <div> <Link to='/basic/useeffect'>UseEffect</Link></div>
            <div><BasicRoutes/></div>
        </div>
        </>
    )
}

export default BasicLayout
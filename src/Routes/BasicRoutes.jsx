import React from "react";
import { Route, Routes } from "react-router";
import UseEffectHook from "../Basics/UseEffectHook/UseEffectHook";
import UseStateHook from "../Basics/UseStateHook/UseStateHook";

const BasicRoutes =() => {
    return (
        <> 
        <div>
            <Routes>
                <Route path="useeffect" element={<UseEffectHook/>}></Route>
                <Route path="usestate" element={<UseStateHook/>}></Route>
            </Routes>
        </div>
        </>
    )
}

export default BasicRoutes
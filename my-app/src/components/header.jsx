import React from "react";
import Navbar from "./Navbar";
const tasks=[

]
function Header(){
    return <React.Fragment>
        <h1>bugtracker</h1>
        <ul>
            <li><a href="/home">home</a></li>
            <li><a href="/login">login</a></li>
            <li><a href="/register">register</a></li>
            <li><a href="/help">help</a></li>
        </ul>

        <p>please login to continue</p>
    </React.Fragment>
}
export default Header;
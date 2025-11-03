import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Logout({ setIsLoggedIn }) {
    const navigate = useNavigate();

    useEffect(() => {
        setIsLoggedIn(false); // ✅ Immediately log out
        navigate("/");        // ✅ Redirect home
    }, [setIsLoggedIn, navigate]);

    return (
        <div className="w3-content w3-text-grey w3-padding-64 w3-center">
            <h2 className="w3-text-light-grey">Logging out...</h2>
        </div>
    );
}

export default Logout;
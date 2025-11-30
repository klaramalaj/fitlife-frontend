import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setIsLoggedIn }) {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try{
            const response = await fetch('http://localhost:8080/login', {
        method: "POST",
        headers: {
            "Accept": "application/json",
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: username,
            password: password
        })
    });

    const status = response.status;
    const responseJson = await response.json();
    console.log("responseJson", responseJson);

    if (status === 200) {
        setIsLoggedIn(true); // Update login state
        navigate("/");       // Redirect to home
    } else {
        alert("Incorrect credentials");
    }

} catch (e) {
    alert("Error: ${e.message}");
        }
};

    return (
        <div className="w3-content w3-text-grey w3-padding-64">
            <h2 className="w3-text-light-grey w3-center">Login</h2>

            <form className="w3-container" style={{ maxWidth: "400px", margin: "auto" }} onSubmit={handleSubmit}>
                <p>
                    <label><i className="fa fa-user"></i> User Name</label>
                    <input className="w3-input w3-padding-16" type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />
                </p>
                <p>
                    <label><i className="fa fa-lock"></i> Password</label>
                    <input className="w3-input w3-padding-16" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </p>
                <p className="w3-center">
                    <button className="w3-button w3-light-grey w3-padding-large" type="submit">Login</button>
                </p>
            </form>
        </div>
    );
}

export default Login;
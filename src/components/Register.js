import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register({ setIsLoggedIn }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [repeatPassword, setRepeatPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch("http://localhost:8080/register", {
                method: "POST",
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: username,
                    password: password,
                    repeatPassword: repeatPassword
                })
            });

            const status = response.status;
            const responseJson = await response.json();
            console.log("responseJson", responseJson);

            if (status === 201) {
                alert("Registration successful!");
                // You can choose one:
                // Option 1: send user to login page
                navigate("/login");
                // Option 2 (if professor wants): log them in immediately
                // setIsLoggedIn(true);
                // navigate("/");
            } else {
                alert("Registration failed");
            }

        } catch (e) {
            alert(`Error: ${e.message}`);
        }
    };

    const handleReset = () => {
        setUsername("");
        setPassword("");
        setRepeatPassword("");
    };

    return (
        <div className="w3-content w3-text-grey w3-padding-64">
            <h2 className="w3-text-light-grey w3-center">Registration</h2>
            <hr style={{ maxWidth: "500px", margin: "auto" }} className="w3-opacity" />

            <form
                className="w3-container"
                style={{ maxWidth: "500px", margin: "auto" }}
                onSubmit={handleSubmit}
            >
                <p>
                    <label><i className="fa fa-user"></i> User Name</label>
                    <input
                        className="w3-input w3-padding-16"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </p>

                <p>
                    <label><i className="fa fa-lock"></i> Password</label>
                    <input
                        className="w3-input w3-padding-16"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </p>

                <p>
                    <label><i className="fa fa-lock"></i> Repeat Password</label>
                    <input
                        className="w3-input w3-padding-16"
                        type="password"
                        value={repeatPassword}
                        onChange={(e) => setRepeatPassword(e.target.value)}
                        required
                    />
                </p>

                <p className="w3-center">
                    <button
                        className="w3-button w3-light-grey w3-padding-large"
                        type="submit"
                    >
                        Submit
                    </button>

                    <button
                        className="w3-button w3-light-grey w3-padding-large"
                        type="button"
                        style={{ marginLeft: "10px" }}
                        onClick={handleReset}
                    >
                        Reset
                    </button>
                </p>

                <p className="w3-center">
                    Already have an account? <a href="/login">Login here</a>.
                </p>
            </form>
        </div>
    );
}

export default Register;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register({ setIsLoggedIn, setUserId }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [repeatPassword, setRepeatPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password !== repeatPassword) {
            alert("Passwords do not match");
            return;
        }

        try {
            const response = await fetch("http://localhost:8080/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    userName: username,
                    password: password
                })
            });

            if (response.status === 201) {
                const data = await response.json();
                setIsLoggedIn(true);
                setUserId(data.id);
                navigate("/");
            }
            else if (response.status === 409) {
                alert("Account already exists. Please log in.");
            }

        } catch (e) {
            alert(`Error: ${e.message}`);
        }
    };

    return (
        <div className="w3-content w3-text-grey w3-padding-64">
            <h2 className="w3-text-light-grey w3-center">Register</h2>

            <form
                className="w3-container"
                style={{ maxWidth: "500px", margin: "auto" }}
                onSubmit={handleSubmit}
            >
                <p>
                    <label>User Name</label>
                    <input
                        className="w3-input w3-padding-16"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </p>

                <p>
                    <label>Password</label>
                    <input
                        className="w3-input w3-padding-16"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </p>

                <p>
                    <label>Repeat Password</label>
                    <input
                        className="w3-input w3-padding-16"
                        type="password"
                        value={repeatPassword}
                        onChange={(e) => setRepeatPassword(e.target.value)}
                        required
                    />
                </p>

                <p className="w3-center">
                    <button className="w3-button w3-light-grey w3-padding-large">
                        Submit
                    </button>
                </p>
            </form>
        </div>
    );
}

export default Register;

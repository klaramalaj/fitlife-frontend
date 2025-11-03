import React from "react";

function Login() {
    return (
        <div className="w3-padding-large" id="main">
            <div className="w3-content w3-text-grey w3-padding-64">
                {/* Title */}
                <h2 className="w3-text-light-grey w3-center">Login</h2>
                <hr style={{ maxWidth: "400px", margin: "auto" }} className="w3-opacity" />

                {/* Intro text */}
                <p className="w3-center w3-large">
                    Welcome back! Please enter your username and password.
                </p>

                {/* Login Form */}
                <form className="w3-container" style={{ maxWidth: "400px", margin: "auto" }}>
                    <p>
                        <label>
                            <i className="fa fa-user"></i> User Name
                        </label>
                        <input
                            className="w3-input w3-padding-16"
                            type="text"
                            placeholder="Enter your username"
                            required
                        />
                    </p>

                    <p>
                        <label>
                            <i className="fa fa-lock"></i> Password
                        </label>
                        <input
                            className="w3-input w3-padding-16"
                            type="password"
                            placeholder="Enter your password"
                            required
                        />
                    </p>

                    <p className="w3-center">
                        <button className="w3-button w3-light-grey w3-padding-large" type="submit">
                            Login
                        </button>
                        <button className="w3-button w3-light-grey w3-padding-large" type="reset">
                            Reset
                        </button>
                    </p>

                    <p className="w3-center">
                        Don't have an account?{" "}
                        <a href="/register" className="w3-text-light-grey">
                            Register here
                        </a>.
                    </p>
                </form>
            </div>
        </div>
    );
}

export default Login;
import React from "react";

function Register() {
    return (
        <div className="w3-padding-large" id="main">
            <div className="w3-content w3-justify w3-text-grey w3-padding-64">
                {/* Title */}
                <h2 className="w3-text-light-grey w3-center">Registration</h2>
                <hr style={{ width: "500px", margin: "auto" }} className="w3-opacity" />

                {/* Intro text */}
                <p className="w3-center w3-large">
                    Create your FitLife account to unlock personalized workouts, challenges, and meal planning tools.
                </p>

                {/* Registration Form */}
                <form className="w3-container" style={{ maxWidth: "500px", margin: "auto" }}>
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
                            placeholder="Password"
                            required
                        />
                    </p>

                    <p>
                        <label>
                            <i className="fa fa-lock"></i> Repeat Password
                        </label>
                        <input
                            className="w3-input w3-padding-16"
                            type="password"
                            placeholder="Re-enter your password"
                            required
                        />
                    </p>

                    <p className="w3-center">
                        <button className="w3-button w3-light-grey w3-padding-large" type="submit">
                            Submit
                        </button>
                        <button className="w3-button w3-light-grey w3-padding-large" type="reset">
                            Reset
                        </button>
                    </p>

                    <p className="w3-center">
                        Already have an account?{" "}
                        <a href="/login" className="w3-text-light-grey">
                            Login here
                        </a>.
                    </p>
                </form>
            </div>
        </div>
    );
}

export default Register;
import React from "react";

function Logout() {
    return (
        <div className="w3-padding-large" id="main">
            <div className="w3-content w3-text-grey w3-padding-64">
                {/* Title */}
                <h2 className="w3-text-light-grey w3-center">Logout</h2>
                <hr style={{ maxWidth: "400px", margin: "auto" }} className="w3-opacity" />

                <p className="w3-center w3-large">
                    You have successfully logged out.
                    <br />
                    Every step counts — come back tomorrow stronger!
                    <br />
                    <a
                        href="/login"
                        className="w3-button w3-light-grey w3-margin-top"
                    >
                        <i className="fa fa-sign-in"></i> Login Again
                    </a>
                </p>
            </div>
        </div>
    );
}

export default Logout;
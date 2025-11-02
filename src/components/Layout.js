import React from "react";
import { Link, Outlet } from "react-router-dom";

const Layout = () => {
    return (
        <div>
            {/* Sidebar Navigation */}
            <nav className="w3-sidebar w3-bar-block w3-small w3-hide-small w3-center" style={{ background: "#222" }}>
                <img src="img/mylogo.png" style={{ width: "100%" }} alt="FitLife Logo" />

                <Link to="/" className="w3-bar-item w3-button w3-padding-large w3-hover-black">
                    <i className="fa fa-home w3-xxlarge"></i>
                    <p>HOME</p>
                </Link>

                <Link to="/register" className="w3-bar-item w3-button w3-padding-large w3-hover-black">
                    <i className="fa fa-user-plus w3-xxlarge"></i>
                    <p>REGISTER</p>
                </Link>

                <Link to="/account" className="w3-bar-item w3-button w3-padding-large w3-hover-black">
                    <i className="fa fa-address-card w3-xxlarge"></i>
                    <p>ACCOUNT</p>
                </Link>

                <Link to="/login" className="w3-bar-item w3-button w3-padding-large w3-hover-black">
                    <i className="fa fa-key w3-xxlarge"></i>
                    <p>LOGIN</p>
                </Link>

                <Link to="/logout" className="w3-bar-item w3-button w3-padding-large w3-hover-black">
                    <i className="fa fa-sign-out w3-xxlarge"></i>
                    <p>LOGOUT</p>
                </Link>
            </nav>

            {/* Page Content Area */}
            <div className="w3-padding-large" id="main">
                {/* This is where page components (Home, Login, etc.) will load */}
                <Outlet />

                {/* Footer */}
                <footer className="w3-content w3-padding-64 w3-text-grey w3-center">
                    <p className="w3-large">Stay connected with FitLife</p>

                    <a
                        href="https://www.youtube.com/@dianaconfortifit/featured"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w3-hover-opacity"
                    >
                        <i className="fa fa-youtube w3-xxlarge"></i>
                    </a>

                    <a
                        href="https://www.instagram.com/senada.greca/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w3-hover-opacity"
                    >
                        <i className="fa fa-instagram w3-xxlarge"></i>
                    </a>

                    <a
                        href="https://rarebody.com.au/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w3-hover-opacity"
                    >
                        <i className="fa fa-globe w3-xxlarge"></i>
                    </a>

                    <p className="w3-medium">&copy; 2025 FitLife. All Rights Reserved.</p>
                </footer>
            </div>
        </div>
    );
};

export default Layout;
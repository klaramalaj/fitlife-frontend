import React, { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

function Layout({ isLoggedIn }) {
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => setMenuOpen(!menuOpen);
    const closeMenu = () => setMenuOpen(false);

    return (
        <>
            <nav className="w3-sidebar w3-bar-block w3-small w3-hide-small w3-center w3-black">
                <img src="/img/mylogo.png" style={{ width: "100%" }} alt="FitLife Logo" />

                <NavLink to="/" className="w3-bar-item w3-button w3-padding-large w3-hover-grey">
                    <i className="fa fa-home w3-xxlarge"></i>
                    <p>HOME</p>
                </NavLink>

                {!isLoggedIn && (
                    <>
                        <NavLink to="/register" className="w3-bar-item w3-button w3-padding-large w3-hover-grey">
                            <i className="fa fa-user-plus w3-xxlarge"></i>
                            <p>REGISTER</p>
                        </NavLink>
                        <NavLink to="/login" className="w3-bar-item w3-button w3-padding-large w3-hover-grey">
                            <i className="fa fa-key w3-xxlarge"></i>
                            <p>LOGIN</p>
                        </NavLink>
                    </>
                )}

                {isLoggedIn && (
                    <>
                        <NavLink to="/account" className="w3-bar-item w3-button w3-padding-large w3-hover-grey">
                            <i className="fa fa-address-card w3-xxlarge"></i>
                            <p>ACCOUNT</p>
                        </NavLink>
                        <NavLink to="/logout" className="w3-bar-item w3-button w3-padding-large w3-hover-grey">
                            <i className="fa fa-sign-out w3-xxlarge"></i>
                            <p>LOGOUT</p>
                        </NavLink>
                    </>
                )}
            </nav>

            <div className="w3-top w3-hide-medium w3-hide-large w3-black w3-padding-small">
                <button
                    className="w3-button w3-black w3-xlarge"
                    onClick={toggleMenu}
                    style={{ border: "none" }}
                >
                    ☰
                </button>
                <span className="w3-text-white" style={{ marginLeft: "10px", fontWeight: 600 }}>
          FitLife
        </span>
            </div>

            {menuOpen && (
                <div
                    className="w3-animate-left"
                    style={{
                        position: "fixed",
                        top: 0,
                        left: 0,
                        width: "220px",
                        height: "100%",
                        backgroundColor: "#111",
                        color: "white",
                        zIndex: 10000,
                        overflowY: "auto",
                        paddingTop: "40px",
                    }}
                >
                    <button
                        className="w3-button w3-large w3-right w3-hover-grey"
                        onClick={closeMenu}
                        style={{ marginRight: "10px" }}
                    >
                        ×
                    </button>

                    <NavLink to="/" onClick={closeMenu} className="w3-bar-item w3-button w3-hover-grey">
                        HOME
                    </NavLink>

                    {!isLoggedIn && (
                        <>
                            <NavLink to="/register" onClick={closeMenu} className="w3-bar-item w3-button w3-hover-grey">
                                REGISTER
                            </NavLink>
                            <NavLink to="/login" onClick={closeMenu} className="w3-bar-item w3-button w3-hover-grey">
                                LOGIN
                            </NavLink>
                        </>
                    )}

                    {isLoggedIn && (
                        <>
                            <NavLink to="/account" onClick={closeMenu} className="w3-bar-item w3-button w3-hover-grey">
                                ACCOUNT
                            </NavLink>
                            <NavLink to="/logout" onClick={closeMenu} className="w3-bar-item w3-button w3-hover-grey">
                                LOGOUT
                            </NavLink>
                        </>
                    )}
                </div>
            )}

            <div id="main" className="w3-padding-large">
                <Outlet />

                <footer className="footer">
                    <p>Stay connected with FitLife</p>

                    <div className="social-icons">
                        <a href="https://www.youtube.com/@dianaconfortifit/featured" target="_blank" rel="noopener noreferrer">
                            <i className="fa fa-youtube w3-xxlarge"></i>
                        </a>
                        <a href="https://www.instagram.com/senada.greca/" target="_blank" rel="noopener noreferrer">
                            <i className="fa fa-instagram w3-xxlarge"></i>
                        </a>
                        <a href="https://rarebody.com.au/" target="_blank" rel="noopener noreferrer">
                            <i className="fa fa-globe w3-xxlarge"></i>
                        </a>
                    </div>

                    <p>© 2025 FitLife. All Rights Reserved.</p>
                </footer>
            </div>
        </>
    );
}

export default Layout;
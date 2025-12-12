import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./components/Home";
import Register from "./components/Register";
import Login from "./components/Login";
import Account from "./components/Account";
import Logout from "./components/Logout";

function App() {

    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userId, setUserId] = useState(null); // 🔥 REQUIRED

    return (
        <Router>
            <Routes>
                <Route path="/" element={<Layout isLoggedIn={isLoggedIn} />}>
                    <Route index element={<Home />} />

                    <Route
                        path="login"
                        element={
                            <Login
                                setIsLoggedIn={setIsLoggedIn}
                                setUserId={setUserId}
                            />
                        }
                    />

                    <Route
                        path="register"
                        element={
                            <Register
                                setIsLoggedIn={setIsLoggedIn}
                                setUserId={setUserId}
                            />
                        }
                    />

                    <Route
                        path="account"
                        element={<Account userId={userId} />}
                    />

                    <Route
                        path="logout"
                        element={
                            <Logout
                                setIsLoggedIn={setIsLoggedIn}
                                setUserId={setUserId}
                            />
                        }
                    />
                </Route>
            </Routes>
        </Router>
    );
}

export default App;

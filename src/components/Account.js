import React, { useState, useEffect } from "react";

function Account() {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [address1, setAddress1] = useState("");
    const [address2, setAddress2] = useState("");
    const [city, setCity] = useState("");
    const [state, setState] = useState("");
    const [zip, setZip] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");

    // ------------------------ GET ACCOUNT DATA WHEN PAGE LOADS ------------------------
    useEffect(() => {
        const loadAccountData = async () => {
            try {
                const response = await fetch("http://localhost:8080/account?username=testUser");
                const data = await response.json();

                console.log("GET account response:", data);

                // Put dummy data into form fields
                setFirstName(data.firstName || "");
                setLastName(data.lastName || "");
            } catch (e) {
                alert(`Error loading account: ${e.message}`);
            }
        };

        loadAccountData();
    }, []);

    // ------------------------ HANDLE SUBMIT (POST to /account) ------------------------
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch("http://localhost:8080/account", {
                method: "POST",
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    firstName,
                    lastName,
                    address1,
                    address2,
                    city,
                    state,
                    zip,
                    phone,
                    email
                })
            });

            const status = response.status;
            const responseJson = await response.json();
            console.log("POST account response:", responseJson);

            if (status === 201) {
                alert("Account information updated!");
            } else {
                alert("Account update failed");
            }

        } catch (e) {
            alert(`Error: ${e.message}`);
        }
    };
    // ------------------------ HANDLE RESET ------------------------
    const handleReset = () => {
        setFirstName("");
        setLastName("");
        setAddress1("");
        setAddress2("");
        setCity("");
        setState("");
        setZip("");
        setPhone("");
        setEmail("");
    };
    // ------------------------ UI ------------------------
    return (
        <div className="w3-padding-large" id="main">
            <div className="w3-content w3-text-grey w3-padding-64">
                <h2 className="w3-text-light-grey w3-center">Account Information</h2>
                <hr style={{ width: "600px", margin: "auto" }} className="w3-opacity" />

                <p className="w3-center w3-large">
                    Please complete your account details below.
                </p>

                <form
                    className="w3-container"
                    style={{ maxWidth: "600px", margin: "auto" }}
                    onSubmit={handleSubmit}
                >
                    <p>
                        <label><i className="fa fa-user"></i> First Name</label>
                        <input
                            className="w3-input w3-padding-16"
                            type="text"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            required
                        />
                    </p>

                    <p>
                        <label><i className="fa fa-user"></i> Last Name</label>
                        <input
                            className="w3-input w3-padding-16"
                            type="text"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            required
                        />
                    </p>

                    <p>
                        <label><i className="fa fa-home"></i> Address Line 1</label>
                        <input
                            className="w3-input w3-padding-16"
                            type="text"
                            value={address1}
                            onChange={(e) => setAddress1(e.target.value)}
                            required
                        />
                    </p>

                    <p>
                        <label><i className="fa fa-home"></i> Address Line 2</label>
                        <input
                            className="w3-input w3-padding-16"
                            type="text"
                            value={address2}
                            onChange={(e) => setAddress2(e.target.value)}
                        />
                    </p>

                    <p>
                        <label><i className="fa fa-building"></i> City</label>
                        <input
                            className="w3-input w3-padding-16"
                            type="text"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            required
                        />
                    </p>

                    <p>
                        <label><i className="fa fa-flag"></i> State</label>
                        <select
                            className="w3-select w3-padding-16"
                            required
                            value={state}
                            onChange={(e) => setState(e.target.value)}
                        >
                            <option value="" disabled>Choose your state</option>
                            {[
                                "AL","AK","AZ","AR","CA","CO","CT","DE","DC","FL","GA","HI","ID","IL","IN","IA","KS",
                                "KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC",
                                "ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY"
                            ].map((s) => (
                                <option key={s} value={s}>{s}</option>
                            ))}
                        </select>
                    </p>

                    <p>
                        <label><i className="fa fa-envelope"></i> Zip Code</label>
                        <input
                            className="w3-input w3-padding-16"
                            type="text"
                            value={zip}
                            onChange={(e) => setZip(e.target.value)}
                            required
                        />
                    </p>

                    <p>
                        <label><i className="fa fa-phone"></i> Phone Number</label>
                        <input
                            className="w3-input w3-padding-16"
                            type="text"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            required
                        />
                    </p>

                    <p>
                        <label><i className="fa fa-envelope"></i> Email</label>
                        <input
                            className="w3-input w3-padding-16"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </p>

                    <p className="w3-center">
                        <button className="w3-button w3-light-grey w3-padding-large" type="submit">
                            Submit
                        </button>

                        <button
                            type="button"
                            className="w3-button w3-light-grey w3-padding-large"
                            onClick={handleReset}
                        >
                            Reset
                        </button>

                    </p>
                </form>
            </div>
        </div>
    );
}

export default Account;

import React, { useState, useEffect } from "react";

function Account({ userId }) {

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [address1, setAddress1] = useState("");
    const [address2, setAddress2] = useState("");
    const [city, setCity] = useState("");
    const [state, setState] = useState("");
    const [zip, setZip] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");

    // ------------------------ RESET FORM ------------------------
    const resetForm = () => {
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

    // ------------------------ GET ACCOUNT DATA ------------------------
    useEffect(() => {
        if (!userId) return;

        const loadAccountData = async () => {
            try {
                const response = await fetch(
                    `http://localhost:8080/account?userId=${userId}`
                );

                if (response.status === 200) {
                    const data = await response.json();
                    setFirstName(data.firstName || "");
                    setLastName(data.lastName || "");
                    setAddress1(data.address1 || "");
                    setAddress2(data.address2 || "");
                    setCity(data.city || "");
                    setState(data.state || "");
                    setZip(data.zipCode || "");
                    setPhone(data.phoneNumber || "");
                    setEmail(data.email || "");
                }
                else if (response.status === 204) {
                    resetForm();
                }

            } catch (e) {
                alert(`Error loading account: ${e.message}`);
            }
        };

        loadAccountData();
    }, [userId]);

    // ------------------------ POST ACCOUNT DATA ------------------------
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch("http://localhost:8080/account", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    userId,
                    firstName,
                    lastName,
                    address1,
                    address2,
                    city,
                    state,
                    zipCode: zip,
                    phoneNumber: phone,
                    email
                })
            });

            if (response.status === 200 || response.status === 201) {
                alert("Account saved successfully!");
            }

        } catch (e) {
            alert(`Error: ${e.message}`);
        }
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
                        <label>First Name</label>
                        <input
                            className="w3-input w3-padding-16"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            required
                        />
                    </p>

                    <p>
                        <label>Last Name</label>
                        <input
                            className="w3-input w3-padding-16"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            required
                        />
                    </p>

                    <p>
                        <label>Address Line 1</label>
                        <input
                            className="w3-input w3-padding-16"
                            value={address1}
                            onChange={(e) => setAddress1(e.target.value)}
                            required
                        />
                    </p>

                    <p>
                        <label>Address Line 2</label>
                        <input
                            className="w3-input w3-padding-16"
                            value={address2}
                            onChange={(e) => setAddress2(e.target.value)}
                        />
                    </p>

                    <p>
                        <label>City</label>
                        <input
                            className="w3-input w3-padding-16"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            required
                        />
                    </p>

                    {/* ✅ RESTORED ORIGINAL STATE DROPDOWN */}
                    <p>
                        <label>State</label>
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
                        <label>Zip Code</label>
                        <input
                            className="w3-input w3-padding-16"
                            value={zip}
                            onChange={(e) => setZip(e.target.value)}
                            required
                        />
                    </p>

                    <p>
                        <label>Phone Number</label>
                        <input
                            className="w3-input w3-padding-16"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            required
                        />
                    </p>

                    <p>
                        <label>Email</label>
                        <input
                            className="w3-input w3-padding-16"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </p>

                    <p className="w3-center">
                        <button
                            className="w3-button w3-light-grey w3-padding-large"
                            type="submit"
                        >
                            Save Account
                        </button>

                        <button
                            type="button"
                            className="w3-button w3-light-grey w3-padding-large"
                            style={{ marginLeft: "10px" }}
                            onClick={resetForm}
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

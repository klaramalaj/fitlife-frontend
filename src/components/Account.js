import React, {useEffect, useState} from "react";
import {setState} from "jest-circus";

function Account() {

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [address1, setAddress1] = useState("");
    const [address2, setAddress2] = useState("");
    const [city, setCity] = useState("");
    const [zip, setZip] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");

    useEffect(() => {
        async function fetchAccount() {
            try {
                const response = await fetch("http://localhost:8080/account?user=klara"
                );
                const data = await response.json();

                setFirstName(data.firstName || "");
                setLastName(data.lastName || "");
                setAddress1(data.address1 || "");
                setAddress2(data.address2 || "");
                setCity(data.city || "");
                setState(data.state || "");
                setZip(data.zip || "");
                setPhone(data.phone || "");
                setEmail(data.email || "");

            } catch (e) {
                console.log("Error loading account data:", e.message);
            }
        }

        fetchAccount();
    }, []);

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

        if (response.status === 201) {
            alert("Account information saved!");
        } else {
            alert("Could not save account.");
        }    
        
        } catch (e) {
            alert(`Error: ${e.message}`);
        }
    };

    return (
        <div className="w3-padding-large" id="main">
            <div className="w3-content w3-text-grey w3-padding-64">
                {/* Title */}
                <h2 className="w3-text-light-grey w3-center">Account Information</h2>
                <hr style={{ width: "600px", margin: "auto" }} className="w3-opacity" />

                {/* Intro text */}
                <p className="w3-center w3-large">
                    Please complete your account details below.
                </p>

                {/* Form */}
                <form className="w3-container"
                      style={{ maxWidth: "600px", margin: "auto" }}
                      onSubmit={handleSubmit}
                >
                    <p>
                        <label>
                            <i className="fa fa-user"></i> First Name
                        </label>
                        <input
                            className="w3-input w3-padding-16"
                            type="text"
                            placeholder="Enter your first name"
                            onChange={(e) => setFirstName(e.target.value)}
                            required

                        />
                    </p>
                    <p>
                        <label>
                            <i className="fa fa-user"></i> Last Name
                        </label>
                        <input
                            className="w3-input w3-padding-16"
                            type="text"
                            placeholder="Enter your last name"
                            onChange={(e) => setLastName(e.target.value)}
                            required
                        />
                    </p>

                    <p>
                        <label>
                            <i className="fa fa-home"></i> Address Line 1
                        </label>
                        <input
                            className="w3-input w3-padding-16"
                            type="text"
                            placeholder="Street address"
                            onChange={(e) => setAddress1(e.target.value)}
                            required
                        />
                    </p>

                    <p>
                        <label>
                            <i className="fa fa-home"></i> Address Line 2
                        </label>
                        <input
                            className="w3-input w3-padding-16"
                            type="text"
                            placeholder="Apartment, suite, etc. (optional)"
                            onChange={(e) => setAddress2(e.target.value)}
                        />
                    </p>

                    <p>
                        <label>
                            <i className="fa fa-building"></i> City
                        </label>
                        <input
                            className="w3-input w3-padding-16"
                            type="text"
                            placeholder="City"
                            onChange={(e) => setCity(e.target.value)}
                            required
                        />
                    </p>

                    <p>
                        <label>
                            <i className="fa fa-flag"></i> State
                        </label>
                        <select
                            className="w3-select w3-padding-16"
                            required defaultValue=""
                            onChange={(e) => setState(e.target.value)}
                        >


                            <option value="" disabled>
                                Choose your state
                            </option>
                            {[
                                "AL","AK","AZ","AR","CA","CO","CT","DE","DC","FL","GA","HI","ID","IL","IN","IA","KS",
                                "KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC",
                                "ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY",
                            ].map((state) => (
                                <option key={state} value={state}>
                                    {state}
                                </option>
                            ))}
                        </select>
                    </p>

                    <p>
                        <label>
                            <i className="fa fa-envelope"></i> Zip Code
                        </label>
                        <input
                            className="w3-input w3-padding-16"
                            type="text"
                            placeholder="Zip Code"
                            onChange={(e) => setZip(e.target.value)}
                            required
                        />
                    </p>

                    <p>
                        <label>
                            <i className="fa fa-phone"></i> Phone Number
                        </label>
                        <input
                            className="w3-input w3-padding-16"
                            type="text"
                            placeholder="Phone Number"
                            onChange={(e) => setPhone(e.target.value)}
                            required
                        />
                    </p>

                    <p>
                        <label>
                            <i className="fa fa-envelope"></i> Email
                        </label>
                        <input
                            className="w3-input w3-padding-16"
                            type="email"
                            placeholder="Email Address"
                            onChange={(e) => setEmail(e.target.value)}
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
                            type="reset"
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
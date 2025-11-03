import React from "react";

function Account() {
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
                <form className="w3-container" style={{ maxWidth: "600px", margin: "auto" }}>
                    <p>
                        <label>
                            <i className="fa fa-user"></i> First Name
                        </label>
                        <input
                            className="w3-input w3-padding-16"
                            type="text"
                            placeholder="Enter your first name"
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
                            required
                        />
                    </p>

                    <p>
                        <label>
                            <i className="fa fa-flag"></i> State
                        </label>
                        <select className="w3-select w3-padding-16" required defaultValue="">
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
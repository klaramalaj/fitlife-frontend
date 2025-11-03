import React from "react";

function Home() {
    return (
        <div className="w3-padding-large" id="main">
            <header className="w3-container w3-padding-32 w3-center w3-black">
                <h1 className="w3-jumbo">Welcome to FitLife</h1>
                <p className="w3-xlarge">Get Fit, Get Strong.</p>
                <img
                    src="/img/fitness_gym.jpg"
                    alt="Workout Motivation"
                    className="w3-image"
                    width="1108"
                    height="700"
                />
            </header>
        </div>
    );
}

export default Home;
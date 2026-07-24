
import React from "react";

const Shimmer = () => {
    return (
        <div className="main-content">
            <div className="search-bar">
                <div>
                    <input
                        type="search"
                        placeholder="Search Here"
                        className="sbar"
                        disabled
                    />
                </div>
            </div>

            <div className="restro-container">
                <div className="restaurantcontainer">
                    {Array.from({ length: 8 }).map((_, index) => (
                        <div className="shimmer-card" key={index}>
                            <div className="shimmer-img"></div>

                            <div className="shimmer-content">
                                <div className="shimmer-title"></div>

                                <div className="shimmer-row"></div>

                                <div className="shimmer-small"></div>

                                <div className="shimmer-text"></div>

                                <div className="shimmer-text"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Shimmer;
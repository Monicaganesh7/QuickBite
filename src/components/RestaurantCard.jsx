

import React from "react";
import { Link } from "react-router-dom";

const RestaurantCard = ({ restaurant }) => {
    return (
        <Link
            to={`/restaurants/${restaurant.id}`}
            className="restaurant-link"
        >
            <div className="restrocard">
                <div className="restroimage">
                    <img
                        src={restaurant.image}
                        alt={restaurant.name}
                    />
                </div>

                <div className="restrotext">
                    <h2>{restaurant.name}</h2>

                    <div className="ratingdtime">
                        <div className="rating">
                            <img
                                src="https://res.cloudinary.com/da2x6uwy4/image/upload/v1779684875/Star_w6t7wu.svg"
                                alt="Star"
                                className="star"
                            />
                            <p>{restaurant.rating}</p>
                        </div>

                        <div className="deliverytime">
                            <h4>{restaurant.deliveryTime}</h4>
                        </div>
                    </div>

                    <div>
                        <p>{restaurant.costForTwo}</p>
                    </div>

                    <div className="cuisine">
                        <p>{restaurant.cuisines?.join(" | ")}</p>
                    </div>

                    <div className="slocation">
                        <p>{restaurant.areaName}</p>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default RestaurantCard;
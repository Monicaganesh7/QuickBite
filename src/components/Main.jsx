import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import RestaurantCard from "./RestaurantCard.jsx";
import withPromotedLabel from "./withPromotedLabel.jsx";

const PromotedRestaurantCard =
    withPromotedLabel(RestaurantCard);

const Main = ({ restaurantCards }) => {
    const [searchParams] = useSearchParams();
    const category = searchParams.get("category");

    const [value, setValue] = useState("");
    const [isShow, setIsShow] = useState(false);
    const [resData, setResData] = useState(restaurantCards);

    useEffect(() => {
        if (category) {
            const filteredRestaurants = restaurantCards.filter(
                (restaurant) =>
                    restaurant.cuisines.includes(category)
            );

            setResData(filteredRestaurants);
        } else {
            setResData(restaurantCards);
        }
    }, [category, restaurantCards]);

    const searchResults = (e) => {
        const searchText = e.target.value;

        setValue(searchText);

        const baseData = category
            ? restaurantCards.filter((restaurant) =>
                  restaurant.cuisines.includes(category)
              )
            : restaurantCards;

        const searchedRes = baseData.filter((restaurant) =>
            restaurant.name
                .toLowerCase()
                .includes(searchText.toLowerCase())
        );

        setResData(searchedRes);
    };

    function toprated() {
        const baseData = category
            ? restaurantCards.filter((restaurant) =>
                  restaurant.cuisines.includes(category)
              )
            : restaurantCards;

        const topratedrestro = baseData.filter(
            (restaurant) => restaurant.rating > 4.5
        );

        setIsShow(true);
        setResData(topratedrestro);
    }

    function showAll() {
        setIsShow(false);
        setValue("");

        if (category) {
            const filteredRestaurants = restaurantCards.filter(
                (restaurant) =>
                    restaurant.cuisines.includes(category)
            );

            setResData(filteredRestaurants);
        } else {
            setResData(restaurantCards);
        }
    }

    return (
        <div className="main-content">
            <div className="top">
                <div className="filterBar">
                    <input
                        type="text"
                        placeholder="🔍 Search restaurants..."
                        className="sbar"
                        value={value}
                        onChange={searchResults}
                    />

                    {isShow ? (
                        <button
                            className="filterBtn"
                            onClick={showAll}
                        >
                            Show All
                        </button>
                    ) : (
                        <button
                            className="filterBtn"
                            onClick={toprated}
                        >
                            Top Rated
                        </button>
                    )}
                </div>
            </div>

            <div className="restro-container">
                <div className="restaurantcontainer">
                    {resData.map((restaurant) =>
                        restaurant.promoted ? (
                            <PromotedRestaurantCard
                                key={restaurant.id}
                                restaurant={restaurant}
                            />
                        ) : (
                            <RestaurantCard
                                key={restaurant.id}
                                restaurant={restaurant}
                            />
                        )
                    )}
                </div>
            </div>
        </div>
    );
};

export default Main;
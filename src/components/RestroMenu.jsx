import { useParams } from "react-router-dom";
import { useContext, useState } from "react";
import React from "react";
import restaurantMenus from "../data/restaurantMenus";

import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem, clearCart } from "../data/cartSlice.jsx"

function RestroMenu() {
    let { id } = useParams();
    let restaurant = restaurantMenus[id];
    let menuItems = restaurant.menu;
    const [restaurantMenuItems, setRestaurantMenuItems] = useState(menuItems);
    const dispatch = useDispatch();

    const cartItems = useSelector(
        (store) => store.cart.items
    );
    


    function handleCuisine(e) {
        let cuisine_value = e.target.textContent;
        let filteredMenuItems = menuItems.filter((menuItem) => {
            return menuItem.cuisine === cuisine_value;
        });
        setRestaurantMenuItems(filteredMenuItems);
    }

    function handleAllCuisine() {
        setRestaurantMenuItems(menuItems);
    }

    return (
        <div>
            <div className="resmenuContainer">
                <div className="restaurantHero">


                    <div className="resName">

                        <h1>{restaurant.name}</h1>

                        <div className="verifiedImg">
                            <img
                                src="https://res.cloudinary.com/da2x6uwy4/image/upload/v1783069701/download_k7wb6t.png"
                                alt="Verified"
                            />
                        </div>

                    </div>

                    <div className="resDesc">
                        <p>{restaurant.description}</p>
                    </div>

                    <div className="resTop">

                        <div className="resMeta">

                            <div className="resmetaContainer">

                                <img
                                    src="https://img.magnific.com/free-vector/3d-metal-star-isolated_1308-117760.jpg"
                                    alt="Star"
                                    className="resmetaImg"
                                />

                                <div>
                                    <h4>{restaurant.rating}</h4>
                                    <p>Rating</p>
                                </div>

                            </div>

                            <div className="divider"></div>

                            <div className="resmetaContainer">

                                <img
                                    src="https://www.svgrepo.com/show/326742/people-outline.svg"
                                    alt="Customer"
                                    className="resmetaImg"
                                />

                                <div>
                                    <h4>{restaurant.totalRatings}</h4>
                                    <p>Happy Customers</p>
                                </div>

                            </div>

                            <div className="divider"></div>

                            <div className="resmetaContainer">

                                <img
                                    src="https://www.svgrepo.com/show/335217/clock.svg"
                                    alt="Time"
                                    className="resmetaImg"
                                />

                                <div>
                                    <h4>{restaurant.deliveryTime}</h4>
                                    <p>Delivery Time</p>
                                </div>

                            </div>

                            <div className="divider"></div>

                            <div className="resmetaContainer">

                                <img
                                    src="https://www.svgrepo.com/show/532450/rupee-sign.svg"
                                    alt="Rupee"
                                    className="resmetaImg"
                                />

                                <div>
                                    <h4>{restaurant.costForTwo}</h4>
                                    <p>For Two People</p>
                                </div>

                            </div>

                        </div>

                    </div>

                </div>

                <div className="menuSectionTitle">

                    <span className="menuBadge">
                        Explore By Cuisine
                    </span>

                </div>

                <div className="resCuisines">

                    <div className="resAllCuisines">
                        <button
                            className="cuisineButton"
                            onClick={handleAllCuisine}
                        >
                            All
                        </button>
                    </div>

                    {restaurant.cuisines.map((cuisine, i) => {
                        return (
                            <div
                                key={i}
                                className="resCuisine"
                            >
                                <button
                                    className="cuisineButton"
                                    onClick={handleCuisine}
                                >
                                    {cuisine}
                                </button>
                            </div>
                        );
                    })}

                </div>

                <div className="resMenuDisplay">
                    {restaurantMenuItems.map((resMenu) => {
                        const cartItem = cartItems.find(
                            (item) => item.id === resMenu.id
                        );
                        return (
                            <div key={resMenu.id}>
                                <div className="menuContainer">
                                    <div className="resMenuImgCont">
                                        <div className="resMenuImg">
                                            <img src={resMenu.image} alt="MenuItemImage" />
                                        </div>
                                    </div>
                                    <div className="menuDetails">
                                        <h3>{resMenu.name}</h3>
                                        <p>{resMenu.description}</p>
                                    </div>
                                    <div className="menuRating">
                                        <img
                                            src="https://res.cloudinary.com/da2x6uwy4/image/upload/v1779684875/Star_w6t7wu.svg"
                                            alt="Star"
                                            className="star"
                                        />
                                        <p>{resMenu.rating}</p>
                                    </div>
                                    <div className="menuPrice">
                                        <h4>₹{resMenu.price}</h4>

                                        {!cartItem ? (
                                            <button
                                                className="addMenuBtn"
                                                onClick={() => dispatch(addItem(resMenu))}
                                            >
                                                <pre>ADD       +</pre>
                                            </button>
                                        ) : (
                                            <div className="quantityBox">
                                                <button
                                                    className="qtyBtn"
                                                    onClick={() => dispatch(removeItem(resMenu))}
                                                >
                                                    <h3>-</h3>
                                                </button>

                                                <span className="qtyValue">
                                                    {cartItem.quantity}
                                                </span>

                                                <button
                                                    className="qtyBtn"
                                                    onClick={() => dispatch(addItem(resMenu))}
                                                >
                                                    <h3>+</h3>
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )
                    })}

                </div>
            </div>
        </div>

    )
}

export default RestroMenu;
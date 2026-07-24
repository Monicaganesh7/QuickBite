import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
import "../../style.css";

import Header from "./Header.jsx";
import Main from "./Main.jsx";
import Shimmer from "./Shimmer.jsx";
import Cart from "./Cart.jsx";
import RestroMenu from "./RestroMenu.jsx";
import useOnlineStatus from "../data/useOnlineStatus.jsx";
import About from "./About.jsx";
import Home from "./Home.jsx";
import Contact from "./Contact.jsx";
import Footer from "./Footer.jsx";

import restaurantData from "../data/restaurants.js"
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Provider } from "react-redux";
import appStore from "../data/appStore.jsx";


function App() {
    const [restaurantCards, setRestaurantCards] = useState([]);
    const isOnline = useOnlineStatus();

    useEffect(() => {
        setTimeout(() => {
            setRestaurantCards(restaurantData);
        }, 1000);
    }, []);
    if (restaurantCards.length === 0) {
    return (
        <>
            <Header />
            <Shimmer />
            <Footer />
        </>
    );
}

    if (isOnline === false) {
        return (
            <div>
                <h1>📡 No Internet Connection</h1>
                <p>
                    Looks like you're offline right now.
                </p>
                <p>
                    Please check your internet connection and try again.
                    Once you're back online, we'll be ready with your favorite meals.
                </p>
            </div>
        )
    }

    return (
        <>
            <Header />

            <Routes>

                <Route
                    path="/"
                    element={<Home />}
                />

                <Route
                    path="/restaurants"
                    element={
                        <Main
                            restaurantCards={restaurantCards}
                        />
                    }
                />

                <Route
                    path="/restaurants/:id"
                    element={<RestroMenu />}
                />

                <Route
                    path="/about"
                    element={<About />}
                />

                <Route
                    path="/contact"
                    element={<Contact />}
                />

                <Route
                    path="/cart"
                    element={<Cart />}
                />

            </Routes>

            <Footer />
        </>
    );
}

let app = ReactDOM.createRoot(document.getElementById("app"));
app.render(
<BrowserRouter basename="/QuickBite">
    <Provider store={appStore}>
        <App />
    </Provider>
</BrowserRouter>
);
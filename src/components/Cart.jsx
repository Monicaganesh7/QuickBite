import React from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import {
  addItem,
  removeItem,
  clearCart,
} from "../data/cartSlice.jsx";

function Cart() {

  const cartItems = useSelector(
    (store) => store.cart.items
  );

  const dispatch = useDispatch();

  const totalAmount = cartItems.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="empty-cart">

        <div className="empty-cart-card">

          <div className="empty-cart-icon">
            🛒
          </div>

          <h1>Your Cart is Waiting</h1>

          <p>
            Looks like you haven't added any
            delicious meals yet.
          </p>

          <Link
            to="/restaurants"
            className="explore-food-btn"
          >
            Explore Restaurants
          </Link>

        </div>

      </div>
    );
  }

  return (
    <div className="cart-page">

      <div className="cart-main">

        <div className="cart-top">

          <h1>My Cart</h1>

          <button
            className="clear-cart-btn"
            onClick={() => dispatch(clearCart())}
          >
            Clear Cart
          </button>

        </div>

        <div className="cart-items">

          {cartItems.map((item) => (

            <div
              className="cart-item"
              key={item.id}
            >

              <div className="cart-item-info">

                <h2>{item.name}</h2>

                <p className="item-price">
                  ₹{item.price}
                </p>

              </div>

              <div className="cart-item-image">

                <img
                  src={item.image}
                  alt={item.name}
                />

                <div className="quantity-control">

                  <button
                    onClick={() =>
                      dispatch(removeItem(item))
                    }
                  >
                    -
                  </button>

                  <span>
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      dispatch(addItem(item))
                    }
                  >
                    +
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

      <div className="bill-card">

        <h2>Bill Details</h2>

        <div className="bill-row">
          <span>Item Total</span>
          <span>₹{totalAmount}</span>
        </div>

        <div className="bill-row">
          <span>Delivery Fee</span>
          <span>₹40</span>
        </div>

        <div className="bill-row">
          <span>Platform Fee</span>
          <span>₹10</span>
        </div>

        <hr />

        <div className="bill-row total-row">
          <span>To Pay</span>
          <span>
            ₹{totalAmount + 50}
          </span>
        </div>

      </div>

    </div>
  );
}

export default Cart;
import { render, screen } from "@testing-library/react";
import Cart from "../Cart";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../../data/cartSlice";
import { BrowserRouter } from "react-router-dom";
import "@testing-library/jest-dom";

test("should render cart items", () => {
  const store = configureStore({
    reducer: {
      cart: cartReducer,
    },
    preloadedState: {
      cart: {
        items: [
          {
            id: 1,
            name: "Burger",
            price: 150,
            quantity: 2,
            image: "test.jpg",
          },
        ],
      },
    },
  });

  render(
    <Provider store={store}>
      <BrowserRouter>
        <Cart />
      </BrowserRouter>
    </Provider>
  );

  expect(screen.getByText("Burger")).toBeInTheDocument();
  expect(screen.getByText("₹150")).toBeInTheDocument();
});

test("should show empty cart message", () => {
  const store = configureStore({
    reducer: {
      cart: cartReducer,
    },
    preloadedState: {
      cart: {
        items: [],
      },
    },
  });

  render(
    <Provider store={store}>
      <BrowserRouter>
        <Cart />
      </BrowserRouter>
    </Provider>
  );

  expect(
    screen.getByText("Your Cart is Waiting")
  ).toBeInTheDocument();
});

test("should calculate total amount correctly", () => {
  const store = configureStore({
    reducer: {
      cart: cartReducer,
    },
    preloadedState: {
      cart: {
        items: [
          {
            id: 1,
            name: "Pizza",
            price: 100,
            quantity: 2,
            image: "test.jpg",
          },
        ],
      },
    },
  });

  render(
    <Provider store={store}>
      <BrowserRouter>
        <Cart />
      </BrowserRouter>
    </Provider>
  );

  expect(screen.getByText("₹200")).toBeInTheDocument();
  expect(screen.getByText("₹250")).toBeInTheDocument();
});

import { fireEvent } from "@testing-library/react";

test("should clear cart when button clicked", () => {
  const store = configureStore({
    reducer: {
      cart: cartReducer,
    },
    preloadedState: {
      cart: {
        items: [
          {
            id: 1,
            name: "Burger",
            price: 100,
            quantity: 1,
            image: "test.jpg",
          },
        ],
      },
    },
  });

  render(
    <Provider store={store}>
      <BrowserRouter>
        <Cart />
      </BrowserRouter>
    </Provider>
  );

  const clearBtn =
    screen.getByRole("button", {
      name: /clear cart/i,
    });

  fireEvent.click(clearBtn);

  expect(
    screen.getByText("Your Cart is Waiting")
  ).toBeInTheDocument();
});
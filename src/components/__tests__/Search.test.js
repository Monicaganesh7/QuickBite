
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Main from "../Main";
import { BrowserRouter } from "react-router-dom";
const mockRestaurants = [
  {
    id: 1,
    name: "Burger King",
    rating: 4.7,
    promoted: false,
  },
  {
    id: 2,
    name: "Pizza Hut",
    rating: 4.3,
    promoted: false,
  },
  {
    id: 3,
    name: "KFC",
    rating: 4.8,
    promoted: false,
  },
];

test("should filter restaurants based on search input", () => {
  render(
  <BrowserRouter><Main restaurantCards={mockRestaurants} /></BrowserRouter>);

  const searchInput = screen.getByPlaceholderText(
    "🔍 Search restaurants..."
  );

  fireEvent.change(searchInput, {
    target: { value: "pizza" },
  });

  expect(screen.getByText("Pizza Hut")).toBeInTheDocument();

  expect(
    screen.queryByText("Burger King")
  ).not.toBeInTheDocument();

  expect(
    screen.queryByText("KFC")
  ).not.toBeInTheDocument();
});
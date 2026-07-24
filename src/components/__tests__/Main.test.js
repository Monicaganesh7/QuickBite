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
];

test("Should Toggle between Top Rated and Show All buttons", () => {
  render(
    <BrowserRouter>
      <Main restaurantCards={mockRestaurants} />
    </BrowserRouter>
  );

  const topRatedButton = screen.getByRole("button", {
    name: /top rated/i,
  });

  expect(topRatedButton).toBeInTheDocument();

  fireEvent.click(topRatedButton);

  const showAllButton = screen.getByRole("button", {
    name: /show all/i,
  });

  expect(showAllButton).toBeInTheDocument();
});
import { render, screen } from "@testing-library/react";

import "@testing-library/jest-dom";
import { Provider } from "react-redux";
import appStore from "../../data/appStore.jsx";
import Header from "../Header";
import { BrowserRouter } from "react-router-dom";

test("The Header Component should be Rendered on Screen", () => {
    render(<BrowserRouter>
        <Provider store={appStore}>
            <Header />
        </Provider>
    </BrowserRouter>
    );

    const cartLink = screen.getByRole("link", { name: /cart/i });
    expect(cartLink).toBeInTheDocument();
    const heading = screen.getByRole("heading");
    expect(heading).toBeInTheDocument();
})
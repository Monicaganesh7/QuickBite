import { render , screen } from "@testing-library/react";

import "@testing-library/jest-dom";
import Contact from "../Contact";

test("Should button render in Contact" , () =>{
    render(<Contact/>);
   const heading = screen.getByRole("heading");
   expect(heading).toBeInTheDocument();
})

test("Should contain the InputBoxes" , () =>{
    render(<Contact/>);
   const InputBoxes = screen.getAllByRole("textbox");
   expect(InputBoxes.length).toBe(3);
})
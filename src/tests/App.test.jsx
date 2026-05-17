import { render, screen, fireEvent } from "@testing-library/react";
import App from "../App";

describe("Bev’s Market - Extra UI Tests", () => {
  
  test("renders app title correctly", () => {
    render(<App />);
    expect(
      screen.getByRole("heading", { name: /Bev’s Market/i })
    ).toBeInTheDocument();
  });

  test("dark mode toggle changes button text", () => {
    render(<App />);
    
    const button = screen.getByText(/Toggle Dark Mode/i);
    expect(button).toBeInTheDocument();

    fireEvent.click(button);

    expect(
      screen.getByText(/Toggle Light Mode/i)
    ).toBeInTheDocument();
  });

  test("adds item to cart correctly", () => {
    render(<App />);

    const addButtons = screen.getAllByText(/Add to Cart/i);
    fireEvent.click(addButtons[0]);

    expect(
      screen.getByText(/is in your cart/i)
    ).toBeInTheDocument();
  });

  test("filters products by category", () => {
    render(<App />);

    const dropdown = screen.getByRole("combobox");
    fireEvent.change(dropdown, { target: { value: "Fruit" } });

    expect(
      screen.getByRole("heading", { name: /Apple/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Banana/i })
    ).toBeInTheDocument();
    expect(screen.queryByText(/Milk/i)).not.toBeInTheDocument();
  });

});
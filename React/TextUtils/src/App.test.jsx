import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

test("renders the text form and converts to uppercase", async () => {
  const user = userEvent.setup();
  render(<App />);
  expect(screen.getByText(/Enter text to analyze/i)).toBeInTheDocument();
  await user.type(screen.getByRole("textbox"), "Hello World!");
  await user.click(screen.getByRole("button", { name: /Convert To Uppercase/i }));
  expect(screen.getByRole("textbox")).toHaveValue("HELLO WORLD!");
});

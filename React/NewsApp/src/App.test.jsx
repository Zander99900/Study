import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the news navbar", async () => {
  global.fetch = vi.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve({ articles: [], totalResults: 0 }),
    })
  );
  render(<App />);
  expect(screen.getByText(/Zander News/i)).toBeInTheDocument();
  expect(await screen.findByText(/Zander General News/i)).toBeInTheDocument();
});

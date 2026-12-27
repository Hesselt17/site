import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

test("compass links to each page and follows the mouse", () => {
  const { container } = render(<App />);
  const links = screen.getAllByRole("link").map((a) => a.getAttribute("href"));
  expect(links).toEqual(["/Projects", "/Energy", "/AboutMe", "/Wander"]);
  fireEvent(container.querySelector(".compass"), new MouseEvent("pointermove", { bubbles: true, clientX: window.innerWidth, clientY: window.innerHeight / 2 }));
  expect(container.querySelector(".needle").style.transform).toBe("rotate(90deg)");
  expect(container.querySelector(".active").textContent).toBe("EEnergy");
  fireEvent.click(screen.getByRole("link", { name: "Energy" }));
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Energy");
});

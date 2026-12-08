import { describe, it, expect } from "vitest";
import { render,screen } from "@testing-library/react";
import About from "../Components/About";
import React from "react"; 

describe("About", () => {

it("should render the About heading", () => 
  {
  render(<About/>);
  const aboutElement = screen.getByRole("heading", { level: 1 });
  expect(aboutElement).toBeDefined();
  });

it("should render the About heading attribute", () => {
render(<About/>);
const head = screen.getByRole("heading", { level: 1 });
expect(head.getAttribute("align")).toBe("center");
});

it("should have the text about", () => {
render(<About/>);
const text = screen.queryByText(/about/i);
expect(text).toBeDefined();
});

it("should render the developer image", () => {
render(<About/>);
const image = screen.getByRole("img");
expect(image).toBeDefined();
});

it("should have the correct alt attribute", () => {
render(<About/>);
const image = screen.getByRole("img");
expect(image.getAttribute("alt")).toBe("devimage");
});

it("should have the correct CSS class", () => {
render(<About/>);
const image = screen.getByRole("img");
expect(image.classList.contains("userImage")).toBe(true);
});

it("should display the correct button text", () => {
render(<About/>);
const button = screen.getByRole("button");
expect(button.textContent).toBe("Contact developer");
});
});
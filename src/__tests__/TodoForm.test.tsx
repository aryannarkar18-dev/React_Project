import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TodoForm } from "../components/TodoForm";

describe("TodoForm Component", () => {
  it("should render input field and submit button", () => {
    const mockAddTodo = vi.fn();
    render(<TodoForm onAddTodo={mockAddTodo} />);

    expect(screen.getByTestId("todo-input")).toBeInTheDocument();
    expect(screen.getByTestId("todo-submit")).toBeInTheDocument();
  });

  it("should call onAddTodo with input value on submit", async () => {
    const user = userEvent.setup();
    const mockAddTodo = vi.fn();
    render(<TodoForm onAddTodo={mockAddTodo} />);

    const input = screen.getByTestId("todo-input") as HTMLInputElement;
    await user.type(input, "New todo");
    await user.click(screen.getByTestId("todo-submit"));

    expect(mockAddTodo).toHaveBeenCalledWith("New todo");
  });

  it("should clear input after submission", async () => {
    const user = userEvent.setup();
    const mockAddTodo = vi.fn();
    render(<TodoForm onAddTodo={mockAddTodo} />);

    const input = screen.getByTestId("todo-input") as HTMLInputElement;
    await user.type(input, "New todo");
    await user.click(screen.getByTestId("todo-submit"));

    expect(input.value).toBe("");
  });

  it("should prevent empty todo submission", async () => {
    const user = userEvent.setup();
    const mockAddTodo = vi.fn();
    render(<TodoForm onAddTodo={mockAddTodo} />);

    const input = screen.getByTestId("todo-input") as HTMLInputElement;
    await user.type(input, "   ");
    await user.click(screen.getByTestId("todo-submit"));

    expect(mockAddTodo).not.toHaveBeenCalled();
  });

  it("should handle form submission with Enter key", async () => {
    const user = userEvent.setup();
    const mockAddTodo = vi.fn();
    render(<TodoForm onAddTodo={mockAddTodo} />);

    const input = screen.getByTestId("todo-input") as HTMLInputElement;
    await user.type(input, "New todo");
    await user.keyboard("{Enter}");

    expect(mockAddTodo).toHaveBeenCalledWith("New todo");
    expect(input.value).toBe("");
  });
});

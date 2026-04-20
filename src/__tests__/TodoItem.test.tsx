import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TodoItem } from "../components/TodoItem";
import { Todo } from "../types/todo";

describe("TodoItem Component", () => {
  const mockTodo: Todo = {
    id: "1",
    text: "Test todo",
    completed: false,
    createdAt: Date.now(),
  };

  it("should render todo text and buttons", () => {
    const mockToggle = vi.fn();
    const mockDelete = vi.fn();

    render(
      <TodoItem todo={mockTodo} onToggle={mockToggle} onDelete={mockDelete} />,
    );

    expect(screen.getByTestId(`todo-text-${mockTodo.id}`)).toHaveTextContent(
      "Test todo",
    );
    expect(
      screen.getByTestId(`todo-checkbox-${mockTodo.id}`),
    ).toBeInTheDocument();
    expect(
      screen.getByTestId(`todo-delete-${mockTodo.id}`),
    ).toBeInTheDocument();
  });

  it("should call onToggle when checkbox is clicked", async () => {
    const user = userEvent.setup();
    const mockToggle = vi.fn();
    const mockDelete = vi.fn();

    render(
      <TodoItem todo={mockTodo} onToggle={mockToggle} onDelete={mockDelete} />,
    );

    await user.click(screen.getByTestId(`todo-checkbox-${mockTodo.id}`));

    expect(mockToggle).toHaveBeenCalledWith(mockTodo.id);
  });

  it("should call onDelete when delete button is clicked", async () => {
    const user = userEvent.setup();
    const mockToggle = vi.fn();
    const mockDelete = vi.fn();

    render(
      <TodoItem todo={mockTodo} onToggle={mockToggle} onDelete={mockDelete} />,
    );

    await user.click(screen.getByTestId(`todo-delete-${mockTodo.id}`));

    expect(mockDelete).toHaveBeenCalledWith(mockTodo.id);
  });

  it("should show strikethrough for completed todos", () => {
    const completedTodo: Todo = {
      ...mockTodo,
      completed: true,
    };

    const mockToggle = vi.fn();
    const mockDelete = vi.fn();

    render(
      <TodoItem
        todo={completedTodo}
        onToggle={mockToggle}
        onDelete={mockDelete}
      />,
    );

    const textElement = screen.getByTestId(`todo-text-${mockTodo.id}`);
    expect(textElement).toHaveClass("line-through");
  });

  it("should show normal text for active todos", () => {
    const mockToggle = vi.fn();
    const mockDelete = vi.fn();

    render(
      <TodoItem todo={mockTodo} onToggle={mockToggle} onDelete={mockDelete} />,
    );

    const textElement = screen.getByTestId(`todo-text-${mockTodo.id}`);
    expect(textElement).not.toHaveClass("line-through");
  });

  it("should reflect checkbox state based on todo completion", () => {
    const mockToggle = vi.fn();
    const mockDelete = vi.fn();

    const { rerender } = render(
      <TodoItem todo={mockTodo} onToggle={mockToggle} onDelete={mockDelete} />,
    );

    let checkbox = screen.getByTestId(
      `todo-checkbox-${mockTodo.id}`,
    ) as HTMLInputElement;
    expect(checkbox.checked).toBe(false);

    const completedTodo = { ...mockTodo, completed: true };

    rerender(
      <TodoItem
        todo={completedTodo}
        onToggle={mockToggle}
        onDelete={mockDelete}
      />,
    );

    checkbox = screen.getByTestId(
      `todo-checkbox-${mockTodo.id}`,
    ) as HTMLInputElement;
    expect(checkbox.checked).toBe(true);
  });
});

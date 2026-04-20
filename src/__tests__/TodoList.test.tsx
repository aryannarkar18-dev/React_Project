import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TodoList } from "../components/TodoList";
import { Todo } from "../types/todo";

describe("TodoList Component", () => {
  const mockTodos: Todo[] = [
    {
      id: "1",
      text: "Todo 1",
      completed: false,
      createdAt: Date.now(),
    },
    {
      id: "2",
      text: "Todo 2",
      completed: true,
      createdAt: Date.now(),
    },
  ];

  it("should render all todos from list", () => {
    const mockToggle = vi.fn();
    const mockDelete = vi.fn();

    render(
      <TodoList
        todos={mockTodos}
        onToggle={mockToggle}
        onDelete={mockDelete}
      />,
    );

    expect(screen.getByTestId("todo-list")).toBeInTheDocument();
    expect(screen.getByText("Todo 1")).toBeInTheDocument();
    expect(screen.getByText("Todo 2")).toBeInTheDocument();
  });

  it("should show empty state when no todos", () => {
    const mockToggle = vi.fn();
    const mockDelete = vi.fn();

    render(<TodoList todos={[]} onToggle={mockToggle} onDelete={mockDelete} />);

    expect(screen.getByTestId("empty-state")).toBeInTheDocument();
    expect(screen.getByText(/No tasks yet/)).toBeInTheDocument();
  });

  it("should call toggle callback on checkbox click", async () => {
    const user = userEvent.setup();
    const mockToggle = vi.fn();
    const mockDelete = vi.fn();

    render(
      <TodoList
        todos={mockTodos}
        onToggle={mockToggle}
        onDelete={mockDelete}
      />,
    );

    const checkbox = screen.getByTestId("todo-checkbox-1");
    await user.click(checkbox);

    expect(mockToggle).toHaveBeenCalledWith("1");
  });

  it("should call delete callback on delete button click", async () => {
    const user = userEvent.setup();
    const mockToggle = vi.fn();
    const mockDelete = vi.fn();

    render(
      <TodoList
        todos={mockTodos}
        onToggle={mockToggle}
        onDelete={mockDelete}
      />,
    );

    const deleteButton = screen.getByTestId("todo-delete-1");
    await user.click(deleteButton);

    expect(mockDelete).toHaveBeenCalledWith("1");
  });

  it("should render the correct number of todo items", () => {
    const mockToggle = vi.fn();
    const mockDelete = vi.fn();

    render(
      <TodoList
        todos={mockTodos}
        onToggle={mockToggle}
        onDelete={mockDelete}
      />,
    );

    const items = screen.getAllByTestId(/^todo-item-/);
    expect(items).toHaveLength(mockTodos.length);
  });
});

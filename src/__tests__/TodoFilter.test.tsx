import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TodoFilter } from "../components/TodoFilter";

describe("TodoFilter Component", () => {
  const mockOnFilterChange = vi.fn();
  const mockOnClearCompleted = vi.fn();

  const defaultProps = {
    filter: "all" as const,
    onFilterChange: mockOnFilterChange,
    activeCount: 5,
    completedCount: 3,
    onClearCompleted: mockOnClearCompleted,
  };

  beforeEach(() => {
    mockOnFilterChange.mockClear();
    mockOnClearCompleted.mockClear();
  });

  it("should render filter buttons", () => {
    render(<TodoFilter {...defaultProps} />);

    expect(screen.getByTestId("filter-all")).toBeInTheDocument();
    expect(screen.getByTestId("filter-active")).toBeInTheDocument();
    expect(screen.getByTestId("filter-completed")).toBeInTheDocument();
  });

  it("should highlight active filter button", () => {
    render(<TodoFilter {...defaultProps} />);

    const allButton = screen.getByTestId("filter-all");
    expect(allButton).toHaveClass("bg-blue-500");
  });

  it("should call onFilterChange when filter button is clicked", async () => {
    const user = userEvent.setup();
    render(<TodoFilter {...defaultProps} />);

    await user.click(screen.getByTestId("filter-active"));

    expect(mockOnFilterChange).toHaveBeenCalledWith("active");
  });

  it("should display active and completed counts", () => {
    render(<TodoFilter {...defaultProps} />);

    expect(screen.getByTestId("todo-stats")).toHaveTextContent("5 active");
    expect(screen.getByTestId("todo-stats")).toHaveTextContent("3 completed");
  });

  it("should show clear completed button when there are completed todos", () => {
    render(<TodoFilter {...defaultProps} completedCount={3} />);

    expect(screen.getByTestId("clear-completed")).toBeInTheDocument();
  });

  it("should not show clear completed button when no completed todos", () => {
    render(<TodoFilter {...defaultProps} completedCount={0} />);

    expect(screen.queryByTestId("clear-completed")).not.toBeInTheDocument();
  });

  it("should call onClearCompleted when clear button is clicked", async () => {
    const user = userEvent.setup();
    render(<TodoFilter {...defaultProps} />);

    await user.click(screen.getByTestId("clear-completed"));

    expect(mockOnClearCompleted).toHaveBeenCalled();
  });

  it("should update highlighted button when filter prop changes", () => {
    const { rerender } = render(<TodoFilter {...defaultProps} filter="all" />);

    expect(screen.getByTestId("filter-all")).toHaveClass("bg-blue-500");
    expect(screen.getByTestId("filter-active")).not.toHaveClass("bg-blue-500");

    rerender(<TodoFilter {...defaultProps} filter="active" />);

    expect(screen.getByTestId("filter-all")).not.toHaveClass("bg-blue-500");
    expect(screen.getByTestId("filter-active")).toHaveClass("bg-blue-500");
  });
});

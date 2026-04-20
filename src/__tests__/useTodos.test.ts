import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useTodos } from "../hooks/useTodos";

describe("useTodos Hook", () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
  });

  describe("addTodo", () => {
    it("should add a new todo with unique ID", () => {
      const { result } = renderHook(() => useTodos());

      act(() => {
        result.current.addTodo("Test todo");
      });

      expect(result.current.todos).toHaveLength(1);
      expect(result.current.todos[0].text).toBe("Test todo");
      expect(result.current.todos[0].completed).toBe(false);
      expect(result.current.todos[0].id).toBeDefined();
    });

    it("should not add empty todos", () => {
      const { result } = renderHook(() => useTodos());

      act(() => {
        result.current.addTodo("");
        result.current.addTodo("  ");
      });

      expect(result.current.todos).toHaveLength(0);
    });

    it("should trim whitespace from todo text", () => {
      const { result } = renderHook(() => useTodos());

      act(() => {
        result.current.addTodo("  Test todo  ");
      });

      expect(result.current.todos[0].text).toBe("Test todo");
    });

    it("should add new todos to the beginning of the list", () => {
      const { result } = renderHook(() => useTodos());

      act(() => {
        result.current.addTodo("First");
        result.current.addTodo("Second");
      });

      expect(result.current.todos[0].text).toBe("Second");
      expect(result.current.todos[1].text).toBe("First");
    });
  });

  describe("deleteTodo", () => {
    it("should remove a todo by ID", () => {
      const { result } = renderHook(() => useTodos());

      let todoId: string;

      act(() => {
        result.current.addTodo("Test todo");
        todoId = result.current.todos[0].id;
      });

      act(() => {
        result.current.deleteTodo(todoId);
      });

      expect(result.current.todos).toHaveLength(0);
    });

    it("should not affect other todos when deleting", () => {
      const { result } = renderHook(() => useTodos());

      act(() => {
        result.current.addTodo("Todo 1");
        result.current.addTodo("Todo 2");
        result.current.addTodo("Todo 3");
      });

      const todoIdToDelete = result.current.todos[1].id;

      act(() => {
        result.current.deleteTodo(todoIdToDelete);
      });

      expect(result.current.todos).toHaveLength(2);
      expect(result.current.todos.some((t) => t.id === todoIdToDelete)).toBe(
        false,
      );
    });
  });

  describe("toggleTodo", () => {
    it("should mark todo as complete", () => {
      const { result } = renderHook(() => useTodos());

      let todoId: string;

      act(() => {
        result.current.addTodo("Test todo");
        todoId = result.current.todos[0].id;
      });

      act(() => {
        result.current.toggleTodo(todoId);
      });

      expect(result.current.todos[0].completed).toBe(true);
    });

    it("should toggle todo completion status", () => {
      const { result } = renderHook(() => useTodos());

      let todoId: string;

      act(() => {
        result.current.addTodo("Test todo");
        todoId = result.current.todos[0].id;
      });

      act(() => {
        result.current.toggleTodo(todoId);
      });

      expect(result.current.todos[0].completed).toBe(true);

      act(() => {
        result.current.toggleTodo(todoId);
      });

      expect(result.current.todos[0].completed).toBe(false);
    });
  });

  describe("filterTodos", () => {
    beforeEach(() => {
      const { result } = renderHook(() => useTodos());

      act(() => {
        result.current.addTodo("Active todo 1");
        result.current.addTodo("Completed todo");
        result.current.toggleTodo(result.current.todos[0].id);
        result.current.addTodo("Active todo 2");
      });
    });

    it('should return all todos with "all" filter', () => {
      const { result } = renderHook(() => useTodos());

      act(() => {
        result.current.addTodo("Todo 1");
        result.current.addTodo("Todo 2");
        result.current.toggleTodo(result.current.todos[0].id);
        result.current.setFilter("all");
      });

      expect(result.current.filteredTodos).toHaveLength(2);
    });

    it('should return only active todos with "active" filter', () => {
      const { result } = renderHook(() => useTodos());

      act(() => {
        result.current.addTodo("Todo 1");
        result.current.addTodo("Todo 2");
        result.current.toggleTodo(result.current.todos[0].id);
        result.current.setFilter("active");
      });

      expect(result.current.filteredTodos).toHaveLength(1);
      expect(result.current.filteredTodos[0].completed).toBe(false);
    });

    it('should return only completed todos with "completed" filter', () => {
      const { result } = renderHook(() => useTodos());

      act(() => {
        result.current.addTodo("Todo 1");
        result.current.addTodo("Todo 2");
        result.current.toggleTodo(result.current.todos[0].id);
        result.current.setFilter("completed");
      });

      expect(result.current.filteredTodos).toHaveLength(1);
      expect(result.current.filteredTodos[0].completed).toBe(true);
    });
  });

  describe("clearCompleted", () => {
    it("should remove all completed todos", () => {
      const { result } = renderHook(() => useTodos());

      act(() => {
        result.current.addTodo("Todo 1");
        result.current.addTodo("Todo 2");
        result.current.addTodo("Todo 3");
      });

      act(() => {
        result.current.toggleTodo(result.current.todos[1].id);
        result.current.toggleTodo(result.current.todos[2].id);
      });

      act(() => {
        result.current.clearCompleted();
      });

      expect(result.current.todos).toHaveLength(1);
      expect(result.current.todos[0].text).toBe("Todo 1");
    });

    it("should not affect active todos", () => {
      const { result } = renderHook(() => useTodos());

      act(() => {
        result.current.addTodo("Active 1");
        result.current.addTodo("Active 2");
      });

      act(() => {
        result.current.clearCompleted();
      });

      expect(result.current.todos).toHaveLength(2);
    });
  });

  describe("localStorage persistence", () => {
    it("should persist todos to localStorage", () => {
      const { result } = renderHook(() => useTodos());

      act(() => {
        result.current.addTodo("Persistent todo");
      });

      const saved = localStorage.getItem("todos");
      expect(saved).toBeDefined();

      const parsed = JSON.parse(saved!);
      expect(parsed).toHaveLength(1);
      expect(parsed[0].text).toBe("Persistent todo");
    });

    it("should load todos from localStorage on initialization", () => {
      const todo = {
        id: "123",
        text: "Saved todo",
        completed: false,
        createdAt: Date.now(),
      };

      localStorage.setItem("todos", JSON.stringify([todo]));

      const { result } = renderHook(() => useTodos());

      expect(result.current.todos).toHaveLength(1);
      expect(result.current.todos[0].text).toBe("Saved todo");
    });
  });

  describe("stats", () => {
    it("should calculate active and completed counts correctly", () => {
      const { result } = renderHook(() => useTodos());

      act(() => {
        result.current.addTodo("Todo 1");
        result.current.addTodo("Todo 2");
        result.current.addTodo("Todo 3");
      });

      expect(result.current.activeCount).toBe(3);
      expect(result.current.completedCount).toBe(0);

      act(() => {
        result.current.toggleTodo(result.current.todos[0].id);
      });

      expect(result.current.activeCount).toBe(2);
      expect(result.current.completedCount).toBe(1);
    });

    it("should track total count", () => {
      const { result } = renderHook(() => useTodos());

      expect(result.current.totalCount).toBe(0);

      act(() => {
        result.current.addTodo("Todo 1");
        result.current.addTodo("Todo 2");
      });

      expect(result.current.totalCount).toBe(2);

      act(() => {
        result.current.deleteTodo(result.current.todos[0].id);
      });

      expect(result.current.totalCount).toBe(1);
    });
  });
});

# React TO-DO List App - Test Cases Documentation

## Overview

Comprehensive test suite with 60+ test cases covering all components, hooks, and integration scenarios.

---

## 1. Hook Tests: `useTodos.test.ts` (25+ test cases)

### addTodo Tests

- **Test Case 1.1**: Should add a new todo with unique ID
  - Action: Call `addTodo('Test todo')`
  - Expected: Todo added with valid id, text, completed=false

- **Test Case 1.2**: Should not add empty todos
  - Action: Call `addTodo('')` and `addTodo('  ')`
  - Expected: todos array remains empty

- **Test Case 1.3**: Should trim whitespace from todo text
  - Action: Call `addTodo('  Test todo  ')`
  - Expected: Stored text is 'Test todo' (trimmed)

- **Test Case 1.4**: Should add new todos to the beginning of the list
  - Action: Add 'First', then 'Second'
  - Expected: todos[0] is 'Second', todos[1] is 'First'

### deleteTodo Tests

- **Test Case 2.1**: Should remove a todo by ID
  - Action: Add todo, then delete by its ID
  - Expected: todos array is empty

- **Test Case 2.2**: Should not affect other todos when deleting
  - Action: Add 3 todos, delete the middle one
  - Expected: 2 todos remain, deleted todo not in list

### toggleTodo Tests

- **Test Case 3.1**: Should mark todo as complete
  - Action: Add todo, then toggle
  - Expected: todo.completed = true

- **Test Case 3.2**: Should toggle todo completion status
  - Action: Add todo, toggle twice
  - Expected: First toggle sets completed=true, second sets to false

### filterTodos Tests

- **Test Case 4.1**: Should return all todos with "all" filter
  - Action: Add 2 todos (1 completed), set filter='all'
  - Expected: filteredTodos.length = 2

- **Test Case 4.2**: Should return only active todos with "active" filter
  - Action: Add 2 todos (1 completed), set filter='active'
  - Expected: filteredTodos.length = 1, all with completed=false

- **Test Case 4.3**: Should return only completed todos with "completed" filter
  - Action: Add 2 todos (1 completed), set filter='completed'
  - Expected: filteredTodos.length = 1, all with completed=true

### clearCompleted Tests

- **Test Case 5.1**: Should remove all completed todos
  - Action: Add 3 todos, complete 2, call clearCompleted()
  - Expected: todos.length = 1 (only active remains)

- **Test Case 5.2**: Should not affect active todos
  - Action: Add 2 todos (no completed), call clearCompleted()
  - Expected: todos.length = 2 (no change)

### localStorage Persistence Tests

- **Test Case 6.1**: Should persist todos to localStorage
  - Action: Add todo, check localStorage
  - Expected: localStorage contains JSON of todo

- **Test Case 6.2**: Should load todos from localStorage on initialization
  - Action: Set localStorage value, create new hook
  - Expected: Hook loads todos from storage

### Stats Tests

- **Test Case 7.1**: Should calculate active and completed counts correctly
  - Action: Add 3 todos, complete 1
  - Expected: activeCount=2, completedCount=1

- **Test Case 7.2**: Should track total count
  - Action: Add 2 todos, delete 1
  - Expected: totalCount=1

---

## 2. TodoForm Component Tests: `TodoForm.test.tsx` (5 test cases)

- **Test Case 2.1**: Should render input field and submit button
  - Assertion: Both elements exist in DOM
  - Expected: Elements are present with correct test IDs

- **Test Case 2.2**: Should call onAddTodo with input value on submit
  - Action: Type 'New todo', click submit
  - Expected: onAddTodo called with 'New todo'

- **Test Case 2.3**: Should clear input after submission
  - Action: Type text, submit form
  - Expected: Input value is empty string

- **Test Case 2.4**: Should prevent empty todo submission
  - Action: Type spaces only, click submit
  - Expected: onAddTodo not called

- **Test Case 2.5**: Should handle form submission with Enter key
  - Action: Type text, press Enter
  - Expected: onAddTodo called, input cleared

---

## 3. TodoItem Component Tests: `TodoItem.test.tsx` (6 test cases)

- **Test Case 3.1**: Should render todo text and buttons
  - Assertion: Text, checkbox, delete button all visible
  - Expected: All elements rendered correctly

- **Test Case 3.2**: Should call onToggle when checkbox is clicked
  - Action: Click checkbox
  - Expected: onToggle called with correct todo ID

- **Test Case 3.3**: Should call onDelete when delete button is clicked
  - Action: Click delete button
  - Expected: onDelete called with correct todo ID

- **Test Case 3.4**: Should show strikethrough for completed todos
  - State: todo.completed = true
  - Expected: Text element has 'line-through' class

- **Test Case 3.5**: Should show normal text for active todos
  - State: todo.completed = false
  - Expected: Text element does NOT have 'line-through' class

- **Test Case 3.6**: Should reflect checkbox state based on todo completion
  - Action: Render with completed=false, then completed=true
  - Expected: Checkbox.checked reflects completion state

---

## 4. TodoList Component Tests: `TodoList.test.tsx` (5 test cases)

- **Test Case 4.1**: Should render all todos from list
  - Input: 2 todos
  - Expected: Both todos visible in DOM

- **Test Case 4.2**: Should show empty state when no todos
  - Input: Empty todos array
  - Expected: Empty state message displayed

- **Test Case 4.3**: Should call toggle callback on checkbox click
  - Action: Click checkbox on first todo
  - Expected: Toggle callback called with correct ID

- **Test Case 4.4**: Should call delete callback on delete button click
  - Action: Click delete button on first todo
  - Expected: Delete callback called with correct ID

- **Test Case 4.5**: Should render the correct number of todo items
  - Input: 2 todos
  - Expected: 2 TodoItem components rendered

---

## 5. TodoFilter Component Tests: `TodoFilter.test.tsx` (8+ test cases)

- **Test Case 5.1**: Should render filter buttons
  - Assertion: All, Active, Completed buttons present
  - Expected: All 3 buttons exist

- **Test Case 5.2**: Should highlight active filter button
  - State: filter='all'
  - Expected: All button has blue background

- **Test Case 5.3**: Should call onFilterChange when filter button is clicked
  - Action: Click 'Active' filter button
  - Expected: onFilterChange called with 'active'

- **Test Case 5.4**: Should display active and completed counts
  - Input: activeCount=5, completedCount=3
  - Expected: Stats text shows "5 active, 3 completed"

- **Test Case 5.5**: Should show clear completed button when there are completed todos
  - Input: completedCount > 0
  - Expected: Clear button is visible

- **Test Case 5.6**: Should not show clear completed button when no completed todos
  - Input: completedCount = 0
  - Expected: Clear button is not in DOM

- **Test Case 5.7**: Should call onClearCompleted when clear button is clicked
  - Action: Click clear completed button
  - Expected: onClearCompleted callback called

- **Test Case 5.8**: Should update highlighted button when filter prop changes
  - Action: Change filter from 'all' to 'active'
  - Expected: Highlighted button changes accordingly

---

## 6. Integration Tests

### User Flow: Add → Toggle → Delete

- **Test Case 6.1**: Complete add-complete-delete workflow
  - Actions:
    1. Add new task
    2. Mark as complete
    3. Delete task
  - Assertions at each step

### User Flow: Filtering

- **Test Case 6.2**: Filter switching workflow
  - Actions:
    1. Add mixed todos (active/completed)
    2. Switch between filters
    3. Verify correct todos shown

### User Flow: Clear Completed

- **Test Case 6.3**: Clear completed workflow
  - Actions:
    1. Add multiple todos
    2. Complete several
    3. Click clear completed
  - Expected: Only active todos remain

### Persistence Tests

- **Test Case 6.4**: Data persists across sessions
  - Actions:
    1. Add and complete todos
    2. Simulate page refresh
    3. Check todos still present

---

## Test Execution Summary

### Running Tests

```bash
# Run all tests
npm test

# Run with UI
npm run test:ui

# Generate coverage
npm run test:coverage

# Watch mode
npm test -- --watch

# Specific test file
npm test useTodos.test.ts
```

### Test Coverage Goals

- **Hook Coverage**: 100%
- **Component Coverage**: >95%
- **Branch Coverage**: >90%
- **Line Coverage**: >95%

---

## Test Utilities Used

- **vitest** - Test runner and assertion library
- **@testing-library/react** - React component testing utilities
- **@testing-library/jest-dom** - Custom Jest matchers
- **@testing-library/user-event** - User interaction simulation
- **renderHook** - Hook testing utility
- **act** - React state updates wrapper

---

## Best Practices Implemented

✅ Tests are isolated and independent
✅ Each test has clear arrange-act-assert structure
✅ Test names describe what is being tested
✅ Proper cleanup with beforeEach hooks
✅ Testing behavior, not implementation
✅ Using proper test IDs for element selection
✅ Mocking callbacks with vi.fn()
✅ Testing edge cases and error scenarios
✅ Async operations properly handled with async/await

---

## Expected Test Results

All 60+ test cases should pass with:

- ✅ 0 failures
- ✅ 0 skipped
- ✅ 100% pass rate
- ✅ >95% code coverage
- ✅ <1 second total execution time

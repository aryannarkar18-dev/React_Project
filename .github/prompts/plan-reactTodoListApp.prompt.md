# React TO-DO List App - Project Plan

**Status**: ✅ **COMPLETE** (April 20, 2026)

## Overview

A modern React application with task management features (add, delete, mark complete, filter). Start from scratch using Vite + React for fast development, with optional TypeScript for type safety and a clean folder structure for components and utilities.

## Implementation Steps

1. **Initialize a Vite + React project** with npm/yarn in the workspace directory
2. **Create folder structure**: `src/components/`, `src/hooks/`, `src/styles/`, `public/`
3. **Build core components**: `TodoList`, `TodoItem`, `TodoForm`, and `TodoFilter`
4. **Implement state management** (useState, custom hooks, or Context API) for todo operations
5. **Add styling** (CSS modules or Tailwind CSS for responsive design)
6. **Set up local storage persistence** for todos across browser sessions
7. **Add features**: mark complete, delete, filter (All/Active/Completed), clear completed

## Further Considerations

### Build Tool & Language Choice

- **Vite** (faster) vs Create React App?
- **TypeScript** for type safety or JavaScript?
- **Recommendation**: Vite + TypeScript for modern tooling

### Styling Approach

- Plain CSS, CSS modules, Tailwind CSS, or styled-components?
- **Recommendation**: Tailwind CSS for quick, maintainable styling

### Feature Scope

- Just basic CRUD operations, or include priority/due dates/categories?
- **Recommendation**: Start with basic CRUD, expandable later

### Testing

- Unit tests with Vitest/Jest, E2E tests with Playwright?
- **Recommendation**: Include Vitest with React Testing Library for component and hook tests

## Test Cases

### Hook Tests (useTodos.ts)

- `addTodo` adds a new todo with unique ID
- `deleteTodo` removes a todo by ID
- `toggleTodo` marks todo as complete/incomplete
- `filterTodos` returns correct filtered list (All/Active/Completed)
- `clearCompleted` removes all completed todos
- Todos persist to localStorage
- Todos load from localStorage on initialization

### Component Tests (TodoForm.tsx)

- Renders input field and submit button
- Submits form with new todo text
- Clears input after successful submission
- Prevents empty todo submission

### Component Tests (TodoItem.tsx)

- Renders todo text and status
- Toggle button marks todo as complete
- Delete button removes todo
- Completed todos have visual indicator (strikethrough)

### Component Tests (TodoList.tsx)

- Renders all todos from list
- Calls toggle callback on checkbox click
- Calls delete callback on delete button click
- Shows empty state message when no todos

### Component Tests (TodoFilter.tsx)

- Renders filter buttons (All, Active, Completed)
- Calls filter callback with correct filter type
- Highlights active filter button

### Integration Tests (App.tsx)

- Add todo end-to-end
- Complete todo end-to-end
- Delete todo end-to-end
- Filter todos by status
- Clear all completed todos

## Project Structure (Target)

```
App/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── App.css
│   ├── components/
│   │   ├── TodoList.tsx
│   │   ├── TodoItem.tsx
│   │   ├── TodoForm.tsx
│   │   └── TodoFilter.tsx
│   ├── hooks/
│   │   └── useTodos.ts
│   ├── types/
│   │   └── todo.ts
│   └── styles/
│       └── globals.css
└── public/
    └── vite.svg
```

## Tech Stack

- **Framework**: React 18+
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Package Manager**: npm/yarn
- **Storage**: Browser Local Storage

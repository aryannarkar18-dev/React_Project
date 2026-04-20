# React TO-DO List App

A modern, fully-featured TO-DO list application built with React, TypeScript, and Tailwind CSS. Features a clean interface with task management, filtering, and persistent local storage.

## Features

- ✅ **Add Tasks** - Create new tasks with a simple form
- ✅ **Mark Complete** - Toggle tasks between active and completed
- ✅ **Delete Tasks** - Remove individual tasks
- ✅ **Filter Tasks** - View All, Active, or Completed tasks
- ✅ **Clear Completed** - Remove all completed tasks at once
- ✅ **Persistent Storage** - All tasks saved to browser's localStorage
- ✅ **Task Statistics** - View counts of active and completed tasks
- ✅ **Responsive Design** - Beautiful UI that works on all screen sizes
- ✅ **Comprehensive Tests** - Unit and integration tests for all components and hooks

## Tech Stack

- **Framework**: React 18+
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Testing**: Vitest + React Testing Library
- **State Management**: React Hooks (useState, useEffect, useCallback)
- **Storage**: Browser LocalStorage API

## Project Structure

```
src/
├── components/
│   ├── TodoForm.tsx       # Form to add new tasks
│   ├── TodoItem.tsx       # Individual task component
│   ├── TodoList.tsx       # List container for tasks
│   └── TodoFilter.tsx     # Filter and stats section
├── hooks/
│   └── useTodos.ts        # Custom hook for todo logic
├── types/
│   └── todo.ts            # TypeScript interfaces
├── styles/
│   └── globals.css        # Global styles
├── __tests__/
│   ├── setup.ts           # Test environment setup
│   ├── useTodos.test.ts   # Hook tests
│   ├── TodoForm.test.tsx  # Form component tests
│   ├── TodoItem.test.tsx  # Item component tests
│   ├── TodoList.test.tsx  # List component tests
│   └── TodoFilter.test.tsx # Filter component tests
├── App.tsx                # Main app component
└── main.tsx               # Entry point
```

## Getting Started

### Prerequisites

- Node.js 16+ (Recommend 18+)
- npm or yarn

### Installation

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```
   The app will open at `http://localhost:5173`

### Development Commands

```bash
# Run development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm test

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage

# Lint code
npm run lint
```

## Test Cases

### Hook Tests (useTodos.ts)

- ✅ Add todos with unique IDs
- ✅ Prevent empty todo submission
- ✅ Trim whitespace from input
- ✅ Delete todos by ID
- ✅ Toggle completion status
- ✅ Filter todos (All/Active/Completed)
- ✅ Clear all completed todos
- ✅ Persist todos to localStorage
- ✅ Load todos from localStorage
- ✅ Track stats (active/completed counts)

### Component Tests

**TodoForm**

- ✅ Render input and submit button
- ✅ Submit form with Enter key or button click
- ✅ Clear input after submission
- ✅ Prevent empty submissions

**TodoItem**

- ✅ Render todo text and action buttons
- ✅ Toggle completion on checkbox click
- ✅ Delete todo on button click
- ✅ Show strikethrough for completed tasks
- ✅ Reflect checkbox state based on completion

**TodoList**

- ✅ Render all todos from array
- ✅ Show empty state message
- ✅ Call toggle callback on checkbox
- ✅ Call delete callback on delete button
- ✅ Render correct number of items

**TodoFilter**

- ✅ Render filter buttons (All/Active/Completed)
- ✅ Highlight active filter button
- ✅ Change filter on button click
- ✅ Display active/completed counts
- ✅ Show/hide clear completed button
- ✅ Call clear completed callback

## Usage

### Adding a Task

1. Type your task in the input field
2. Click "Add" button or press Enter
3. Task appears at the top of the list

### Managing Tasks

- **Complete a task**: Click the checkbox next to the task
- **Delete a task**: Click the "Delete" button
- **View specific tasks**: Use filter buttons (All, Active, Completed)
- **Clear completed**: Click "Clear completed" button

### Persistent Storage

All tasks are automatically saved to your browser's localStorage. They'll persist even after closing and reopening the browser.

## Architecture

### State Management

The app uses the custom `useTodos` hook which:

- Manages todo state with `useState`
- Syncs with localStorage using `useEffect`
- Provides optimized callbacks with `useCallback`
- Returns filtered todos based on current filter

### Component Hierarchy

```
App
├── TodoForm (handles input)
├── TodoList
│   └── TodoItem[] (individual tasks)
└── TodoFilter (filtering and stats)
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Components are built with proper TypeScript types
- Callbacks are memoized with `useCallback`
- Effects are optimized with proper dependency arrays
- localStorage operations are debounced through effect batching

## Future Enhancements

- [ ] Add due dates and priorities
- [ ] Categories/Tags for organizing tasks
- [ ] Dark mode support
- [ ] Task editing capability
- [ ] Cloud sync with backend
- [ ] Recurring tasks
- [ ] Task notifications
- [ ] Drag and drop reordering

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues or questions, please open an issue on the GitHub repository.

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**

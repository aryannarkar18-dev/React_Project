import { useTodos } from "./hooks/useTodos";
import { TodoForm } from "./components/TodoForm";
import { TodoList } from "./components/TodoList";
import { TodoFilter } from "./components/TodoFilter";
import "./styles/globals.css";

function App() {
  const {
    filteredTodos,
    filter,
    setFilter,
    addTodo,
    deleteTodo,
    toggleTodo,
    clearCompleted,
    completedCount,
    activeCount,
    totalCount,
  } = useTodos();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            My TO-DO List
          </h1>
          <p className="text-gray-600">Stay organized and productive</p>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          {/* Form */}
          <TodoForm onAddTodo={addTodo} />

          {/* Stats */}
          <div className="mb-4 text-sm text-gray-500">
            {totalCount > 0 && (
              <p>
                Total:{" "}
                <span className="font-semibold text-gray-700">
                  {totalCount}
                </span>{" "}
                tasks
              </p>
            )}
          </div>

          {/* List */}
          <TodoList
            todos={filteredTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />

          {/* Filter and Stats */}
          {totalCount > 0 && (
            <TodoFilter
              filter={filter}
              onFilterChange={setFilter}
              activeCount={activeCount}
              completedCount={completedCount}
              onClearCompleted={clearCompleted}
            />
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>Built with React, TypeScript, and Tailwind CSS</p>
        </div>
      </div>
    </div>
  );
}

export default App;

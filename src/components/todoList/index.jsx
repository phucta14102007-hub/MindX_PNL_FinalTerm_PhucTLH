import TodoItem from '../todoItem';
import './style.css';

// Danh sách task
function TodoList({
  todos,
  currentTab,
  onToggleTodo,
  onDeleteTodo,
  onDeleteAllCompleted,
}) {
  const isCompletedTab = currentTab === 'completed';

  return (
    <>
      <ul className="todo-list">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            showDelete={isCompletedTab}
            onToggle={onToggleTodo}
            onDelete={onDeleteTodo}
          />
        ))}
      </ul>

      {/* Xóa all task */}
      {isCompletedTab && todos.length > 0 && (
        <div className="delete-all-wrapper">
          <button
            type="button"
            className="delete-all-btn"
            onClick={onDeleteAllCompleted}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6" />
              <path d="M14 11v6" />
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
            </svg>
            <span>delete all</span>
          </button>
        </div>
      )}
    </>
  );
}

export default TodoList;

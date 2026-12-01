import './style.css';

// Hiển thị task
function TodoItem({ todo, showDelete, onToggle, onDelete }) {
  return (
    <li className="todo-item">
      <label className="todo-label">
        <input
          type="checkbox"
          className="todo-checkbox"
          checked={!todo.active}
          onChange={() => onToggle(todo.id)}
        />
        <span className={todo.active ? 'todo-text' : 'todo-text completed'}>
          {todo.text}
        </span>
      </label>

      {/* Xóa task */}
      {showDelete && (
        <button
          type="button"
          className="todo-delete-btn"
          onClick={() => onDelete(todo.id)}
          title="Xóa task"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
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
        </button>
      )}
    </li>
  );
}

export default TodoItem;

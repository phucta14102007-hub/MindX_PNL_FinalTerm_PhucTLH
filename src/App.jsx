import { useState, useEffect } from 'react';
import TabBar from './components/tabBar';
import TodoForm from './components/todoForm';
import TodoList from './components/todoList';
import './App.css';

const storageKey = 'ci_todo_tasks';

const initialTodos = [
  { id: 'default-1', text: 'Do coding challenges', active: true },
  { id: 'default-2', text: 'Do coding challenges', active: true },
  { id: 'default-3', text: 'Do coding challenges', active: false },
];

// localStorage
function loadInitialTodos() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved !== null) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
    return initialTodos;
  }
  return initialTodos;
}

function App() {
  const [todos, setTodos] = useState(loadInitialTodos);
  const [currentTab, setCurrentTab] = useState('all');

  // Lưu danh sách
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(todos));
    } catch (error) {
      console.error(error);
    }
  }, [todos]);

  // Thêm task
  const handleAddTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      active: true,
    };
    setTodos((prev) => [...prev, newTodo]);
  };

  // active
  const handleToggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, active: !todo.active } : todo
      )
    );
  };

  // Xóa task completed
  const handleDeleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => !(todo.id === id && !todo.active)));
  };

  // Xóa all task completed
  const handleDeleteAllCompleted = () => {
    setTodos((prev) => prev.filter((todo) => todo.active));
  };

  // Hiển thị theo tab
  const filteredTodos =
    currentTab === 'active'
      ? todos.filter((todo) => todo.active === true)
      : currentTab === 'completed'
        ? todos.filter((todo) => todo.active === false)
        : todos;

  return (
    <main className="todo-container">
      <h1 className="todo-title">#todo</h1>

      <TabBar currentTab={currentTab} onTabChange={setCurrentTab} />

      {currentTab !== 'completed' && <TodoForm onAddTodo={handleAddTodo} />}

      <TodoList
        todos={filteredTodos}
        currentTab={currentTab}
        onToggleTodo={handleToggleTodo}
        onDeleteTodo={handleDeleteTodo}
        onDeleteAllCompleted={handleDeleteAllCompleted}
      />
    </main>
  );
}

export default App;

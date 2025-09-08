import React, { useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import { v4 } from 'uuid'
import { toast } from 'react-toastify';

const App = () => {
  const [todos, setTodos] = useState([]);

  const addTodo = (text) => {
    if (!text) {
      toast.error('Please enter todo', {
        position: "top-center",
        autoClose: 2000,
        hideProgressBar: true,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: false,
        progress: undefined,
        theme: "light",
      });

      return;
    }
    const isToDoExist = todos.some((todo) => todo.text === text);
    if (!isToDoExist) {
      setTodos([...todos, { id: v4(), text, completed: false }]);
    } else {
      toast.error('TODO already exist...', {
        position: "top-center",
        autoClose: 2000,
        hideProgressBar: true,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: false,
        progress: undefined,
        theme: "light",
      });
    }
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  return (
    <div className="min-h-screen flex items-start justify-center bg-gradient-to-tr from-teal-200 to-red-200 p-4">
      <div className="w-full max-w-md bg-red-500 text-white shadow-lg p-6">
        <h1 className="text-2xl font-bold mb-2 py-2 border-b border-white/30">To-Do List</h1>
        <TodoForm addTodo={addTodo} />
        <TodoList todos={todos} deleteTodo={deleteTodo} toggleTodo={toggleTodo} />
      </div>
    </div>
  )
}

export default App

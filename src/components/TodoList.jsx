import React from 'react'
import { FaTrash } from 'react-icons/fa'

const TodoList = ({ todos, deleteTodo, toggleTodo }) => {
    return (
        <ul className="space-y-2">
            {todos.length === 0 && (
                <p className="text-white text-center">No todo yet!</p>
            )}
            {todos.map((todo) => (
                <li
                    key={todo.id}
                    className="flex items-center justify-between border-white/30 bg-white/30 p-2"
                >
                    <span
                        onClick={() => toggleTodo(todo.id)}
                        className={`flex-grow cursor-pointer ${todo.completed ? "line-through text-gray-400" : ""
                            }`}
                    >
                        {todo.text}
                    </span>
                    <button
                        onClick={() => deleteTodo(todo.id)}
                        className="ml-2 text-red-500 hover:text-red-700"
                    >
                        <FaTrash className='text-white' />
                    </button>
                </li>
            ))}
        </ul>
    )
}

export default TodoList

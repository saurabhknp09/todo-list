import React, { useState } from "react";

const TodoForm = ({ addTodo }) => {
    const [input, setInput] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        addTodo(input);
        setInput("");
    };

    return (
        <div>
            <h3 className="mb-2">New Todo</h3>
            <form onSubmit={handleSubmit} className="flex mb-4">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Add a new todo"
                    className="flex-grow p-2 outline-none bg-white text-black/80 me-2"
                />
                <button
                    type="submit"
                    className="px-4 py-2 border border-white/50 text-white hover:text-white hover:bg-white/30 hover:border-white/30 focus:text-white focus:bg-white/30 focus:border-white/30 active:text-white active:border-white/30 active:bg-white/30 cursor-pointer"
                >
                    Add
                </button>
            </form>
        </div>
    );
};

export default TodoForm;

import React, { createContext, useContext, useState } from 'react';

// 1. Create the Context
const TodoContext = createContext();

/**
 * COMPONENT: TodoItem
 * Displays title and deletes via context
 */
const TodoItem = ({ id, title }) => {
  const { deleteTodo } = useContext(TodoContext);

  return (
    <li style={{ marginBottom: '10px', listStyle: 'none', borderBottom: '1px solid #eee', paddingBottom: '5px' }}>
      <span style={{ marginRight: '20px' }}>{title}</span>
      <button 
        onClick={() => deleteTodo(id)} 
        style={{ color: 'red', cursor: 'pointer' }}
      >
        Delete
      </button>
    </li>
  );
};

/**
 * COMPONENT: TodoList
 * Reads todos from context and maps them
 */
const TodoList = () => {
  const { todos } = useContext(TodoContext);

  return (
    <ul style={{ padding: 0 }}>
      {todos.map((todo) => (
        <TodoItem key={todo.id} id={todo.id} title={todo.title} />
      ))}
    </ul>
  );
};

/**
 * COMPONENT: AddTodo
 * Uses context to add new items
 */
const AddTodo = () => {
  const { addTodo } = useContext(TodoContext);
  const [text, setText] = useState(""); // Local state only for input tracking

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      addTodo(text);
      setText("");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <input 
        type="text" 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="Enter todo title..."
        style={{ padding: '8px', width: '200px' }}
      />
      <button type="submit" style={{ padding: '8px 15px', marginLeft: '5px' }}>
        Add Todo
      </button>
    </form>
  );
};

/**
 * MAIN COMPONENT: Todos (Provider)
 * Manages global state and functions
 */
export default function Todos() {
  const [todos, setTodos] = useState([
    { id: 1, title: "Learn Context API" },
    { id: 2, title: "Build Todo App" }
  ]);

  const addTodo = (title) => {
    const newTodo = {
      id: Date.now(),
      title: title
    };
    setTodos([...todos, newTodo]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <TodoContext.Provider value={{ todos, addTodo, deleteTodo }}>
      <div style={{ padding: '30px', fontFamily: 'Arial, sans-serif', maxWidth: '400px', margin: 'auto' }}>
        <h2>Todo App (Context API)</h2>
        <AddTodo />
        <TodoList />
      </div>
    </TodoContext.Provider>
  );
}

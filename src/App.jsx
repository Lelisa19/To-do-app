import React, { useState, useEffect } from "react"
import TodoForm from "./components/TodoForm.jsx"
import TodoList from "./components/TodoList.jsx"

import "./index.css"
import { AnimatePresence, motion } from "framer-motion"

function App() {
  // State: list of todos
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos")
    return saved ? JSON.parse(saved) : []
  })

  // State: todo being edited
  const [editItem, setEditItem] = useState(null)

  // State: dark mode toggle
  const [darkMode, setDarkMode] = useState(false)

  // State: search filter
  const [searchText, setSearchText] = useState("")

  // State: active tab (all / completed / active)
  const [activeTab, setActiveTab] = useState("all")

  // Save todos in localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

  // Add or update todo
  const addTodo = (text, id = null) => {
    if (id) {
      setTodos(
        todos.map((todo) =>
          todo.id === id ? { ...todo, text } : todo
        )
      )
      setEditItem(null)
    } else {
      const newTodo = {
        id: Date.now(),
        text,
        completed: false
      }
      setTodos([...todos, newTodo])
    }
  }

  // Delete todo with pop-up confirmation
  const deleteTodo = (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this todo?")
    if (confirmed) {
      setTodos(todos.filter((todo) => todo.id !== id))
    }
  }

  // Toggle complete status
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    )
  }

  // Start editing a todo
  const startEditing = (todo) => {
    setEditItem(todo)
  }

  // Filter todos based on tab
  const filteredTodos = todos.filter((todo) => {
    if (activeTab === "completed") return todo.completed
    if (activeTab === "active") return !todo.completed
    return true
  }).filter((todo) =>
    todo.text.toLowerCase().includes(searchText.toLowerCase())
  )

  return (
    <div className={darkMode ? "todo-app dark" : "todo-app"}>
      {/* Dark mode toggle */}
      <div className="top-bar">
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      <h1>Todo App</h1>

      {/* Search input */}
      <input
        type="text"
        placeholder="Search todos..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        className="search-input"
      />

      {/* Tabs */}
      <div className="tabs">
        <button
          className={activeTab === "all" ? "active-tab" : ""}
          onClick={() => setActiveTab("all")}
        >
          All
        </button>
        <button
          className={activeTab === "active" ? "active-tab" : ""}
          onClick={() => setActiveTab("active")}
        >
          Active
        </button>
        <button
          className={activeTab === "completed" ? "active-tab" : ""}
          onClick={() => setActiveTab("completed")}
        >
          Completed
        </button>
      </div>

      {/* Form to add/edit todo */}
      <TodoForm addTodo={addTodo} editItem={editItem} />

      {/* Todo list with animations */}
      <ul className="todo-list">
        <AnimatePresence>
          {filteredTodos.map((todo) => (
            <motion.li
              key={todo.id}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <TodoList
                todo={todo}
                deleteTodo={deleteTodo}
                toggleComplete={toggleComplete}
                startEditing={startEditing}
              />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  )
}

export default App

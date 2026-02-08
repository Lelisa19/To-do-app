import React, { useState, useEffect } from "react"

function TodoForm({ addTodo, editItem }) {
  const [input, setInput] = useState("")

  // Populate input when editing
  useEffect(() => {
    if (editItem) setInput(editItem.text)
  }, [editItem])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (input.trim() === "") return
    addTodo(input, editItem?.id)
    setInput("")
  }

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        placeholder={editItem ? "Update todo" : "Add a todo"}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="todo-input"
      />
      <button type="submit" className="btn">
        {editItem ? "Update" : "Add"}
      </button>
    </form>
  )
}

export default TodoForm

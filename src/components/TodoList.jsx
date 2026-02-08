import React from "react"

function TodoList({ todo, deleteTodo, toggleComplete, startEditing }) {
  return (
    <div className="todo-item">
      <span
        className={todo.completed ? "completed" : ""}
        onClick={() => toggleComplete(todo.id)}
      >
        {todo.text}
      </span>
      <div className="buttons">
        <button className="edit-btn" onClick={() => startEditing(todo)}>
          Edit
        </button>
        <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
          Delete
        </button>
      </div>
    </div>
  )
}

export default TodoList

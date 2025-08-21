import React, { useState } from 'react'

function AddTodo({ onAddTodo }) {
  const [input, setInput] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (input.trim()) {
      onAddTodo(input)
      setInput('')
    }
  }

  return (
    <form className="add-todo-form" onSubmit={handleSubmit}>
      <div className="input-container">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="What needs to be done?"
          className="todo-input"
          autoFocus
        />
        <button 
          type="submit" 
          className="add-button"
          disabled={!input.trim()}
        >
          <span className="add-icon">+</span>
        </button>
      </div>
    </form>
  )
}

export default AddTodo
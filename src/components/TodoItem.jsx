import React, { useState } from 'react'

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)

  const handleEdit = () => {
    if (editText.trim() && editText !== todo.text) {
      onEdit(editText)
    } else {
      setEditText(todo.text)
    }
    setIsEditing(false)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleEdit()
    }
    if (e.key === 'Escape') {
      setEditText(todo.text)
      setIsEditing(false)
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <button 
          className="toggle-button"
          onClick={onToggle}
          aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
        >
          <span className="checkmark">
            {todo.completed ? '✓' : ''}
          </span>
        </button>
        
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleEdit}
            onKeyDown={handleKeyPress}
            className="edit-input"
            autoFocus
          />
        ) : (
          <div className="todo-text-container">
            <span 
              className="todo-text"
              onDoubleClick={() => setIsEditing(true)}
            >
              {todo.text}
            </span>
            <span className="todo-date">
              {formatDate(todo.createdAt)}
            </span>
          </div>
        )}
      </div>
      
      <div className="todo-actions">
        {!isEditing && (
          <>
            <button 
              className="edit-button"
              onClick={() => setIsEditing(true)}
              aria-label="Edit todo"
            >
              ✏️
            </button>
            <button 
              className="delete-button"
              onClick={onDelete}
              aria-label="Delete todo"
            >
              🗑️
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default TodoItem
import React, { useState, useEffect } from 'react'
import TodoList from './components/TodoList'
import AddTodo from './components/AddTodo'
import FilterButtons from './components/FilterButtons'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [filter, setFilter] = useState('all')

  // Load todos from localStorage on component mount
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos')
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos))
    }
  }, [])

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    }
    setTodos([newTodo, ...todos])
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const editTodo = (id, newText) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText.trim() } : todo
    ))
  }

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed))
  }

  const getFilteredTodos = () => {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed)
      case 'completed':
        return todos.filter(todo => todo.completed)
      default:
        return todos
    }
  }

  const completedCount = todos.filter(todo => todo.completed).length
  const activeCount = todos.length - completedCount

  return (
    <div className="app">
      <div className="todo-container">
        <header className="header">
          <h1>Todo App</h1>
          <p className="subtitle">Stay organized and get things done</p>
        </header>
        
        <AddTodo onAddTodo={addTodo} />
        
        {todos.length > 0 && (
          <>
            <FilterButtons 
              filter={filter} 
              onFilterChange={setFilter}
              activeCount={activeCount}
              completedCount={completedCount}
            />
            
            <TodoList 
              todos={getFilteredTodos()}
              onToggleTodo={toggleTodo}
              onDeleteTodo={deleteTodo}
              onEditTodo={editTodo}
            />
            
            {completedCount > 0 && (
              <div className="footer-actions">
                <button 
                  className="clear-completed"
                  onClick={clearCompleted}
                >
                  Clear Completed ({completedCount})
                </button>
              </div>
            )}
          </>
        )}
        
        {todos.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <h3>No todos yet</h3>
            <p>Add your first todo above to get started!</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
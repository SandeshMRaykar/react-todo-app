import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')
  const [search, setSearch] = useState('')
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('todos')
    if (saved) setTodos(JSON.parse(saved))
  }, [])

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = () => {
    if (input.trim() === '') return
    setTodos([...todos, {
      id: Date.now(),
      text: input,
      completed: false,
      createdAt: new Date().toISOString()
    }])
    setInput('')
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') addTodo()
  }

  const filteredTodos = todos.filter(t =>
    t.text.toLowerCase().includes(search.toLowerCase())
  )

  const completedCount = todos.filter(t => t.completed).length

  return (
    <div className={`container${darkMode ? ' dark' : ''}`}>
      <div className="header">
        <h1>📝 My Todos</h1>
        <button className="theme-toggle" onClick={() => setDarkMode(d => !d)}>
          {darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>

      <div className="input-container">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="What needs to be done?"
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <input
        type="text"
        className="search-input"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search todos..."
      />

      {todos.length === 0 ? (
        <div className="empty-state">No todos yet. Add one above! ✨</div>
      ) : filteredTodos.length === 0 ? (
        <div className="empty-state">No todos match &ldquo;{search}&rdquo;</div>
      ) : (
        <ul className="todo-list">
          {filteredTodos.map(todo => (
            <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
              />
              <span className="todo-text">{todo.text}</span>
              <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="stats">
        <span>{todos.length} task{todos.length !== 1 ? 's' : ''}</span>
        <span>{completedCount} completed</span>
      </div>
    </div>
  )
}

export default App

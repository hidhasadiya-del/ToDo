import axios from 'axios'
import { useEffect, useState } from 'react'
import './App.css'
import TodoForm from './components/TodoForm.jsx'
import TodoList from './components/TodoList.jsx'

const API_URL = 'http://localhost:5000/api/todos'

function App() {
  const [todos, setTodos] = useState([])
  const [title, setTitle] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')

  const fetchTodos = async () => {
    try {
      const response = await axios.get(API_URL)
      setTodos(response.data)
      setError('')
    } catch {
      setError('Could not load tasks. Please check that the server is running.')
    }
  }

  useEffect(() => {
    fetchTodos()
  }, [])

  const handleSubmit = async (event) => {
    event.preventDefault()
    const taskTitle = title.trim()
    if (!taskTitle) return

    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, { title: taskTitle })
      } else {
        await axios.post(API_URL, { title: taskTitle })
      }
      setTitle('')
      setEditingId(null)
      await fetchTodos()
    } catch {
      setError('Could not save the task.')
    }
  }

  const startEditing = (todo) => {
    setEditingId(todo._id)
    setTitle(todo.title)
  }

  const cancelEditing = () => {
    setEditingId(null)
    setTitle('')
  }

  const toggleCompleted = async (todo) => {
    try {
      await axios.put(`${API_URL}/${todo._id}`, {
        completed: !todo.completed,
      })
      await fetchTodos()
    } catch {
      setError('Could not update the task.')
    }
  }

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`)
      if (editingId === id) cancelEditing()
      await fetchTodos()
    } catch {
      setError('Could not delete the task.')
    }
  }

  return (
    <main className="todo-page">
      <section className="todo-card">
        <header className="todo-header">
          <div>
            <p className="eyebrow">My Tasks</p>
            <h1>Todo List</h1>
          </div>
          <span className="task-count">
            {todos.length} {todos.length === 1 ? 'task' : 'tasks'}
          </span>
        </header>
        <TodoForm
          title={title}
          editingId={editingId}
          onTitleChange={setTitle}
          onSubmit={handleSubmit}
          onCancel={cancelEditing}
        />

        {error && <p className="error-message">{error}</p>}
        <TodoList
          todos={todos}
          onToggle={toggleCompleted}
          onEdit={startEditing}
          onDelete={deleteTodo}
        />
      </section>
    </main>
  )
}

export default App

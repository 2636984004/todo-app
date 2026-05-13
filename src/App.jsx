import { useState, useEffect } from 'react'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import FilterBar from './components/FilterBar'

const PRIORITIES = ['high', 'medium', 'low']

export default function App() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState({ category: '', priority: '', completed: 'all', search: '' })
  const [editingTask, setEditingTask] = useState(null)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    window.api.getTasks().then(setTasks)
  }, [])

  function save(updated) {
    setTasks(updated)
    window.api.saveTasks(updated)
  }

  function addTask(task) {
    save([...tasks, { ...task, id: crypto.randomUUID(), completed: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }])
    setShowForm(false)
  }

  function updateTask(task) {
    save(tasks.map(t => t.id === task.id ? { ...task, updatedAt: new Date().toISOString() } : t))
    setEditingTask(null)
  }

  function deleteTask(id) {
    save(tasks.filter(t => t.id !== id))
  }

  function toggleComplete(id) {
    save(tasks.map(t => t.id === id ? { ...t, completed: !t.completed, updatedAt: new Date().toISOString() } : t))
  }

  const categories = [...new Set(tasks.map(t => t.category).filter(Boolean))]

  const filtered = tasks.filter(t => {
    if (filter.category && t.category !== filter.category) return false
    if (filter.priority && t.priority !== filter.priority) return false
    if (filter.completed === 'active' && t.completed) return false
    if (filter.completed === 'done' && !t.completed) return false
    if (filter.search && !t.title.toLowerCase().includes(filter.search.toLowerCase())) return false
    return true
  }).sort((a, b) => {
    const pi = PRIORITIES.indexOf
    const pd = pi(a.priority) - pi(b.priority)
    if (pd !== 0) return pd
    if (a.dueDate && b.dueDate) return a.dueDate.localeCompare(b.dueDate)
    if (a.dueDate) return -1
    if (b.dueDate) return 1
    return new Date(b.createdAt) - new Date(a.createdAt)
  })

  return (
    <div className="app">
      <header className="header">
        <h1>待办清单</h1>
        <button className="btn-primary" onClick={() => { setEditingTask(null); setShowForm(true) }}>+ 新建任务</button>
      </header>
      <FilterBar filter={filter} setFilter={setFilter} categories={categories} />
      <main className="main">
        <TaskList tasks={filtered} onToggle={toggleComplete} onEdit={t => { setEditingTask(t); setShowForm(true) }} onDelete={deleteTask} />
      </main>
      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div onClick={e => e.stopPropagation()}>
            <TaskForm
              task={editingTask}
              categories={categories}
              onSubmit={editingTask ? updateTask : addTask}
              onCancel={() => setShowForm(false)}
            />
          </div>
        </div>
      )}
    </div>
  )
}

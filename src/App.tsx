import { useEffect, useState } from "react"
import { api } from "./services/api"
import type { Task } from "./types/Task"

import TaskForm from "./components/TaskForm"
import TaskList from "./components/TaskList"

function App() {

  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)

  const fetchTasks = async () => {
    const res = await api.get("/tasks")
    setTasks(res.data)
    setLoading(false)
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  const createTask = async (title: string) => {
    const res = await api.post("/tasks", { title })

    setTasks([res.data, ...tasks])
  }

  const toggleTask = async (task: Task) => {
    const res = await api.put(`/tasks/${task.id}`, {
      title: task.title,
      completed: !task.completed
    })

    setTasks(tasks.map(t => t.id === task.id ? res.data : t))
  }

  const deleteTask = async (id: number) => {
    await api.delete(`/tasks/${id}`)

    setTasks(tasks.filter(t => t.id !== id))
  }

  if (loading) {
    return <p>Loading...</p>
  }

  return (
    <div style={{ maxWidth: 500, margin: "40px auto" }}>
      <h1>Task Manager</h1>

      <TaskForm onCreate={createTask} />

      <TaskList
        tasks={tasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
      />
    </div>
  )
}

export default App
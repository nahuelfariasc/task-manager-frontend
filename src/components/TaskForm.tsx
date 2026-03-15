import { useState } from "react"

interface Props {
    onCreate: (title: string) => void
}

export default function TaskForm({ onCreate }: Props) {
    const [title, setTitle] = useState("")

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (!title.trim()) return

        onCreate(title)
        setTitle("")
    }

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Nueva tarea..."
        />

        <button type="submit">
            Crear
        </button>
        </form>
    )
}
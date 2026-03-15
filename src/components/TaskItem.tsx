import type { Task } from "../types/Task"

interface Props {
    task: Task
    onToggle: (task: Task) => void
    onDelete: (id: number) => void
}

export default function TaskItem({ task, onToggle, onDelete }: Props) {
    return (
        <li style={{ marginBottom: 10 }}>
        <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task)}
        />

        <span
            style={{
            marginLeft: 10,
            textDecoration: task.completed ? "line-through" : "none"
            }}
        >
            {task.title}
        </span>

        <button
            onClick={() => onDelete(task.id)}
            style={{ marginLeft: 10 }}
        >
            Delete
        </button>
        </li>
    )
}
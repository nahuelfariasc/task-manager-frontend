import type { Task } from "../types/Task"
import TaskItem from "./TaskItem"

interface Props {
    tasks: Task[]
    onToggle: (task: Task) => void
    onDelete: (id: number) => void
}

export default function TaskList({ tasks, onToggle, onDelete }: Props) {
    if (!tasks.length) {
        return <p>No tasks yet</p>
    }

    return (
        <ul>
        {tasks.map((task) => (
            <TaskItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
            />
        ))}
        </ul>
    )
}
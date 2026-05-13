import TaskItem from './TaskItem'

export default function TaskList({ tasks, onToggle, onEdit, onDelete }) {
  if (tasks.length === 0) {
    return <div className="empty">暂无任务，点击「新建任务」开始吧</div>
  }
  return (
    <ul className="task-list">
      {tasks.map(t => (
        <TaskItem key={t.id} task={t} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </ul>
  )
}

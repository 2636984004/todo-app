const PRIORITY_LABEL = { high: '高', medium: '中', low: '低' }
const PRIORITY_CLASS = { high: 'pri-high', medium: 'pri-medium', low: 'pri-low' }

function isOverdue(dueDate) {
  return dueDate && new Date(dueDate) < new Date(new Date().toDateString())
}

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  return (
    <li className={`task-item ${task.completed ? 'done' : ''}`}>
      <input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} />
      <div className="task-body">
        <div className="task-title">
          <span className={`priority-dot ${PRIORITY_CLASS[task.priority]}`} title={PRIORITY_LABEL[task.priority]} />
          <span className="title-text">{task.title}</span>
          {task.category && <span className="tag cat">{task.category}</span>}
          {task.tags?.map(tag => <span key={tag} className="tag">{tag}</span>)}
        </div>
        {task.notes && <p className="task-notes">{task.notes}</p>}
        {task.dueDate && (
          <span className={`due-date ${isOverdue(task.dueDate) && !task.completed ? 'overdue' : ''}`}>
            {task.dueDate}
          </span>
        )}
      </div>
      <div className="task-actions">
        <button onClick={() => onEdit(task)} title="编辑">✏️</button>
        <button onClick={() => onDelete(task.id)} title="删除">🗑️</button>
      </div>
    </li>
  )
}

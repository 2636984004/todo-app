import { useState } from 'react'

const PRIORITIES = [
  { value: 'high', label: '高' },
  { value: 'medium', label: '中' },
  { value: 'low', label: '低' }
]

export default function TaskForm({ task, categories, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    title: task?.title || '',
    notes: task?.notes || '',
    category: task?.category || '',
    tags: task?.tags?.join(', ') || '',
    dueDate: task?.dueDate || '',
    priority: task?.priority || 'medium'
  })

  function set(k, v) { setForm(f => ({ ...f, [k]: v })) }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.title.trim()) return
    onSubmit({
      ...(task || {}),
      title: form.title.trim(),
      notes: form.notes.trim(),
      category: form.category.trim(),
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
      dueDate: form.dueDate || null,
      priority: form.priority
    })
  }

  return (
    <div className="form-card">
      <h2>{task ? '编辑任务' : '新建任务'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="field">
          <label>标题 *</label>
          <input autoFocus value={form.title} onChange={e => set('title', e.target.value)} placeholder="任务标题" />
        </div>
        <div className="field">
          <label>备注</label>
          <textarea value={form.notes} onChange={e => set('notes', e.target.value)} placeholder="可选备注" rows={3} />
        </div>
        <div className="row">
          <div className="field">
            <label>分类</label>
            <input list="cats" value={form.category} onChange={e => set('category', e.target.value)} placeholder="工作 / 个人..." />
            <datalist id="cats">{categories.map(c => <option key={c} value={c} />)}</datalist>
          </div>
          <div className="field">
            <label>优先级</label>
            <select value={form.priority} onChange={e => set('priority', e.target.value)}>
              {PRIORITIES.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
            </select>
          </div>
        </div>
        <div className="row">
          <div className="field">
            <label>截止日期</label>
            <input type="date" value={form.dueDate} onChange={e => set('dueDate', e.target.value)} />
          </div>
          <div className="field">
            <label>标签（逗号分隔）</label>
            <input value={form.tags} onChange={e => set('tags', e.target.value)} placeholder="标签1, 标签2" />
          </div>
        </div>
        <div className="form-actions">
          <button type="button" className="btn-ghost" onClick={onCancel}>取消</button>
          <button type="submit" className="btn-primary">保存</button>
        </div>
      </form>
    </div>
  )
}

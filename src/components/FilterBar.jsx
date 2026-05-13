export default function FilterBar({ filter, setFilter, categories }) {
  function set(k, v) { setFilter(f => ({ ...f, [k]: v })) }

  return (
    <div className="filter-bar">
      <input
        className="search"
        placeholder="搜索任务..."
        value={filter.search}
        onChange={e => set('search', e.target.value)}
      />
      <select value={filter.category} onChange={e => set('category', e.target.value)}>
        <option value="">全部分类</option>
        {categories.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      <select value={filter.priority} onChange={e => set('priority', e.target.value)}>
        <option value="">全部优先级</option>
        <option value="high">高</option>
        <option value="medium">中</option>
        <option value="low">低</option>
      </select>
      <div className="tab-group">
        {[['all', '全部'], ['active', '进行中'], ['done', '已完成']].map(([v, l]) => (
          <button key={v} className={filter.completed === v ? 'active' : ''} onClick={() => set('completed', v)}>{l}</button>
        ))}
      </div>
    </div>
  )
}

import React from 'react'

function FilterButtons({ filter, onFilterChange, activeCount, completedCount }) {
  const filters = [
    { key: 'all', label: 'All', count: activeCount + completedCount },
    { key: 'active', label: 'Active', count: activeCount },
    { key: 'completed', label: 'Completed', count: completedCount }
  ]

  return (
    <div className="filter-container">
      <div className="filter-buttons">
        {filters.map(({ key, label, count }) => (
          <button
            key={key}
            className={`filter-button ${filter === key ? 'active' : ''}`}
            onClick={() => onFilterChange(key)}
          >
            {label}
            <span className="count-badge">{count}</span>
          </button>
        ))}
      </div>
      
      <div className="stats">
        <span className="stat">
          {activeCount} {activeCount === 1 ? 'item' : 'items'} left
        </span>
      </div>
    </div>
  )
}

export default FilterButtons
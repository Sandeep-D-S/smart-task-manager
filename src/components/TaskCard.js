import React from 'react';

export default function TaskCard({ task, onToggle, onRemove }){
  return (
    <div className="card task-card">
      <div className="card-body d-flex align-items-start">
        <div className="form-check me-3">
          <input className="form-check-input" type="checkbox" checked={task.done} onChange={onToggle} id={`chk-${task.id}`} />
        </div>
        <div className="flex-grow-1">
          <h5 className="card-title mb-1" style={{textDecoration: task.done ? 'line-through' : 'none'}}>{task.title}</h5>
          <p className="card-text small text-muted mb-0">{task.desc}</p>
          <p className="card-text small text-muted mt-1">Due: {task.due || '—'}</p>
        </div>
        <div>
          <button className="btn btn-sm btn-outline-danger" onClick={onRemove}>Delete</button>
        </div>
      </div>
    </div>
  );
}
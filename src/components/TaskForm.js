import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

export default function TaskForm({ tasks, setTasks }){
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [due, setDue] = useState('');

  const submit = (e)=>{
    e.preventDefault();
    if(!title.trim()){
      alert('Title is required');
      return;
    }
    const newTask = { id: uuidv4(), title: title.trim(), desc: desc.trim(), due, done: false, createdAt: Date.now() };
    setTasks(prev => [newTask, ...prev]);
    setTitle(''); setDesc(''); setDue('');
  };

  const fillSample = ()=>{
    setTitle('Review PR');
    setDesc('Check code quality and edge cases');
    setDue('');
  };

  return (
    <form onSubmit={submit} className="card p-3">
      <div className="mb-2">
        <label className="form-label">Title *</label>
        <input className="form-control" value={title} onChange={e=>setTitle(e.target.value)} placeholder="Task title" />
      </div>
      <div className="mb-2">
        <label className="form-label">Description</label>
        <textarea className="form-control" rows="3" value={desc} onChange={e=>setDesc(e.target.value)}></textarea>
      </div>
      <div className="mb-2">
        <label className="form-label">Due date</label>
        <input type="date" className="form-control" value={due} onChange={e=>setDue(e.target.value)} />
      </div>
      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary">Add Task</button>
        <button type="button" className="btn btn-outline-secondary" onClick={fillSample}>Sample</button>
      </div>
    </form>
  );
}
import React from 'react';
import TaskCard from './TaskCard';

export default function TaskList({ tasks, setTasks }){
  // drag handlers (HTML5 drag)
  const onDragStart = (e, idx)=>{
    e.dataTransfer.setData('text/plain', idx);
  };
  const onDrop = (e, idx)=>{
    const from = Number(e.dataTransfer.getData('text/plain'));
    if(Number.isNaN(from)) return;
    const newTasks = [...tasks];
    const [moved] = newTasks.splice(from,1);
    newTasks.splice(idx,0,moved);
    setTasks(newTasks);
  };
  const onDragOver = (e)=> e.preventDefault();

  const toggleComplete = (id)=>{
    setTasks(prev => prev.map(t => t.id===id ? {...t, done: !t.done} : t));
  };
  const removeTask = (id)=>{
    setTasks(prev => prev.filter(t=>t.id!==id));
  };

  return (
    <div>
      {tasks.length===0 && <div className="board-placeholder">No tasks yet. Add one on the right.</div>}
      {tasks.map((t, idx) => (
        <div key={t.id}
             draggable
             onDragStart={(e)=>onDragStart(e, idx)}
             onDragOver={onDragOver}
             onDrop={(e)=>onDrop(e, idx)}>
          <TaskCard task={t} onToggle={()=>toggleComplete(t.id)} onRemove={()=>removeTask(t.id)} />
        </div>
      ))}
    </div>
  );
}
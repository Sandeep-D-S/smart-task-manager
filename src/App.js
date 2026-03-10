import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import { loadTasks, saveTasks } from './services/storage';
import { startMockSync, stopMockSync } from './services/mockSync';
import { suggestTasks } from './services/aiSuggest';
import { Routes, Route, Link } from 'react-router-dom';

function Home({ tasks, setTasks }) {
  return (
    <div className="container my-4">
      <div className="row">
        <div className="col-md-7">
          <h3>Tasks</h3>
          <TaskList tasks={tasks} setTasks={setTasks} />
        </div>
        <div className="col-md-5">
          <h3>Add / Edit Task</h3>
          <TaskForm tasks={tasks} setTasks={setTasks} />
          <div className="mt-4">
            <h5>AI Suggestion</h5>
            <button className="btn btn-outline-primary btn-sm" onClick={()=>{
              const suggestion = suggestTasks(tasks);
              alert('AI Suggestion: ' + suggestion);
            }}>Get Suggestion</button>
            <p className="small text-muted mt-2">(AI is a simple client stub for demo.)</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function About() {
  return (
    <div className="container my-4">
      <h3>About</h3>
      <p>This is a demo Smart Task Manager built with React + Bootstrap.</p>
      <p>Features: responsive UI, drag-to-reorder, offline persistence, simulated real-time sync.</p>
    </div>
  );
}

export default function App(){
  const [tasks, setTasks] = useState([]);

  useEffect(()=>{
    const initial = loadTasks();
    setTasks(initial);
    // start simulated sync (pushes updates every 15s)
    startMockSync((remoteUpdate)=>{
      // merge remote update simply: add if new
      setTasks(prev=>{
        const exists = prev.some(t=>t.id===remoteUpdate.id);
        if(exists) return prev;
        const merged = [...prev, remoteUpdate];
        saveTasks(merged);
        return merged;
      });
    });
    return ()=> stopMockSync();
  },[]);

  // persist on tasks change
  useEffect(()=>{
    saveTasks(tasks);
  },[tasks]);

  // simple theme toggle stored in localStorage
  useEffect(()=>{
    const t = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', t);
  },[]);

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home tasks={tasks} setTasks={setTasks} />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <footer className="footer mt-auto py-3 bg-light">
        <div className="container text-center">
          <small>Smart Task Manager — Demo • Built with React • © 2026</small>
          <div className="mt-1"><Link to="/about">About</Link></div>
        </div>
      </footer>
    </>
  );
}
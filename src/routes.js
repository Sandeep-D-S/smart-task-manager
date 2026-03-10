// routes.js
// Centralized route definitions for the Smart Task Manager (React Router v6)

import React from 'react';
import { Routes, Route } from 'react-router-dom';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';

// Home and About components are small and kept here for clarity.
// Alternatively you can import them from separate files.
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
    </div>
  );
}

// AppRoutes receives tasks and setTasks from App and wires them into routes.
export default function AppRoutes({ tasks, setTasks }) {
  return (
    <Routes>
      <Route path="/" element={<Home tasks={tasks} setTasks={setTasks} />} />
      <Route path="/about" element={<About />} />
      {/* Add more routes here as the app grows */}
    </Routes>
  );
}
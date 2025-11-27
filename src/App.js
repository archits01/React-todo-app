import React, { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [inputText, setInputText] = useState('');

  const addTask = () => {
    if (inputText.trim()) {
      const newTask = {
        id: Date.now(),
        text: inputText,
        completed: false
      };
      setTasks([...tasks, newTask]);
      setInputText('');
    }
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const completedCount = tasks.filter(task => task.completed).length;

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">My To-Do List ✏️</h1>
        
        <div className="input-section">
          <input 
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Enter a new task..."
            className="task-input"
          />
          <button onClick={addTask} className="add-btn">
            Add Task
          </button>
        </div>

        {tasks.length === 0 ? (
          <p className="empty-message">No tasks yet! 🎯</p>
        ) : (
          <div>
            <p className="counter">
              Completed: {completedCount} out of {tasks.length}
            </p>
            <TaskList 
              tasks={tasks} 
              onDelete={deleteTask} 
              onToggle={toggleComplete} 
            />
          </div>
        )}
      </div>
    </div>
  );
}

function TaskList({ tasks, onDelete, onToggle }) {
  return (
    <ul className="task-list">
      {tasks.map(task => (
        <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
          <input 
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
            className="task-checkbox"
          />
          <span className="task-text">
            {task.text}
          </span>
          <button 
            onClick={() => onDelete(task.id)}
            className="delete-btn"
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default App;
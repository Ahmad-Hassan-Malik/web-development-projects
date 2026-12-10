import { useState, useEffect } from 'react';
import './App.css';

// =========================================
// 1. CHILD COMPONENT: TaskItem
// =========================================
function TaskItem({ task, onDelete, onToggle }) {
  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <span className="task-text">{task.text}</span>
      <div className="task-actions">
        <button className="btn-complete" onClick={() => onToggle(task.id)}>
          ✔
        </button>
        <button className="btn-delete" onClick={() => onDelete(task.id)}>
          ✖
        </button>
      </div>
    </li>
  );
}

// =========================================
// 2. CHILD COMPONENT: TaskForm
// =========================================
function TaskForm({ onAddTask }) {
  const [inputText, setInputText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // Stop page reload
    if (inputText.trim() === "") return;
    
    onAddTask(inputText);
    setInputText(""); // Clear input
  };

  return (
    <form className="input-section" onSubmit={handleSubmit}>
      <input
        type="text"
        id="taskInput"
        placeholder="What needs to be done?"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        autoComplete="off"
      />
      <button type="submit" id="addBtn">Add Task</button>
    </form>
  );
}

// =========================================
// 3. PARENT COMPONENT: App (The Logic)
// =========================================
function App() {
  // 1. Initialize state from Local Storage (or empty array)
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('myTasks');
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Failed to load tasks:", error);
      return [];
    }
  });

  // 2. Save to Local Storage whenever 'tasks' changes
  useEffect(() => {
    localStorage.setItem('myTasks', JSON.stringify(tasks));
  }, [tasks]);

  // 3. Add Task
  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text: text,
      completed: false
    };
    setTasks([...tasks, newTask]);
  };

  // 4. Delete Task
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // 5. Toggle Complete
  const toggleComplete = (id) => {
    setTasks(tasks.map(task => {
      if (task.id === id) {
        return { ...task, completed: !task.completed };
      }
      return task;
    }));
  };

  return (
    <main className="app-container">
      <header className="app-header">
        <h1>My React To-Do List</h1>
        <p>Stay organized, get things done.</p>
      </header>

      {/* Render the Form Component */}
      <TaskForm onAddTask={addTask} />

      <section className="list-section">
        {/* Conditional Rendering for Empty State */}
        {tasks.length === 0 ? (
          <p className="empty-state">No tasks yet. Add one above!</p>
        ) : (
          <ul id="taskList">
            {/* Render the List Component */}
            {tasks.map(task => (
              <TaskItem 
                key={task.id} 
                task={task} 
                onDelete={deleteTask} 
                onToggle={toggleComplete} 
              />
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default App;
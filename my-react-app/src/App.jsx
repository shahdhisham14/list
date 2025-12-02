import React, { useState } from 'react';
import './App.css'; // Assuming you have some basic CSS or tailwind setup

// --- 1. إنشاء قائمة مهام (Task 1: Create a Task List) ---
const initialTasks = [
  { id: 1, text: 'شراء البقالة', highlighted: false },
  { id: 2, text: 'إنهاء تقرير المشروع', highlighted: false },
  { id: 3, text: 'ممارسة الرياضة', highlighted: false },
  { id: 4, text: 'إرسال بريد إلكتروني للعميل', highlighted: false },
  { id: 5, text: 'قراءة كتاب', highlighted: false },
];

function App() {
  const [tasks, setTasks] = useState(initialTasks);
  
  // --- 2. تمييز مهمة (Task 2: Highlight a Task) ---
  const handleHighlight = (idToHighlight) => {
    // Check for the condition: only one task can be highlighted at a time.
    // If the task is already highlighted, un-highlight it.
    // Otherwise, un-highlight everything else and highlight the selected one.
    setTasks(prevTasks =>
      prevTasks.map(task => {
        if (task.id === idToHighlight) {
          // Toggle the highlight state for the clicked task
          return { ...task, highlighted: !task.highlighted };
        } else if (prevTasks.find(t => t.id === idToHighlight && !t.highlighted)) {
          // If a new task is being highlighted, un-highlight all others.
          return { ...task, highlighted: false };
        }
        return task;
      })
    );
  };

  // --- 3. إعادة التمييز (Task 3: Reset Highlighting) ---
  const handleReset = () => {
    // Set 'highlighted: false' for all tasks
    setTasks(prevTasks =>
      prevTasks.map(task => ({
        ...task,
        highlighted: false,
      }))
    );
  };

  return (
    <div className="container">
      <h1>تطبيق قائمة مهام React</h1>
      
      {/* Reset Button (Task 3) */}
      <button 
        onClick={handleReset} 
        className="reset-button"
      >
        إزالة تمييز جميع المهام
      </button>

      <ul className="task-list">
        {tasks.map(task => (
          <li 
            key={task.id}
            onClick={() => handleHighlight(task.id)}
            // Apply the custom highlight style if 'highlighted' is true
            className={`task-item ${task.highlighted ? 'highlighted' : ''}`}
          >
            {task.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
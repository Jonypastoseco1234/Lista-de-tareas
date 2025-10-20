import React, { useState } from 'react';
import './TaskList.css';

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [editingTask, setEditingTask] = useState(null);
  const [editedTask, setEditedTask] = useState('');

  const handleAddTask = () => {
    if (newTask.trim() !== '') {
      setTasks([...tasks, newTask]);
      setNewTask('');
    }
  };

  const handleDeleteTask = (index) => {
    setTasks(tasks.filter((task, i) => i !== index));
  };

  const handleEditTask = (index) => {
    setEditingTask(index);
    setEditedTask(tasks[index]);
  };

  const handleSaveEditedTask = () => {
    const updatedTasks = [...tasks];
    updatedTasks[editingTask] = editedTask;
    setTasks(updatedTasks);
    setEditingTask(null);
  };

  return (
    <div className="task-list">
      <h1>Lista de Tareas</h1>
      
      <input
        type="text"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Nueva tarea"
      />
      <button onClick={handleAddTask}>Agregar</button>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            {editingTask === index ? (
              <input
                type="text"
                value={editedTask}
                onChange={(e) => setEditedTask(e.target.value)}
              />
            ) : (
              task
            )}
            {editingTask === index ? (
              <button onClick={handleSaveEditedTask}>Guardar</button>
            ) : (
              <button className="edit-button" onClick={() => handleEditTask(index)}>Editar</button>
            )}
            <button className="delete-button" onClick={() => handleDeleteTask(index)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;
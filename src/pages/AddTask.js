import React, { useContext } from 'react';
import { TaskContext } from '../context/TaskContext';
import TaskForm from '../components/TaskForm';
import { useNavigate } from 'react-router-dom'; // ✅ useNavigate no lugar de useHistory

const AddTask = () => {
  const { addTask } = useContext(TaskContext);
  const navigate = useNavigate(); // ✅ substitui useHistory

  const handleAdd = (task) => {
    addTask(task);
    navigate('/'); // ✅ substitui history.push('/')
  };

  return <TaskForm onSubmit={handleAdd} />;
};

export default AddTask;
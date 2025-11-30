import React, { useContext } from 'react';
import { TaskContext } from '../context/TaskContext';
import TaskForm from '../components/TaskForm';
import { useParams, useNavigate } from 'react-router-dom'; // ✅ useNavigate

const EditTask = () => {
  const { tasks, editTask } = useContext(TaskContext);
  const { id } = useParams();
  const navigate = useNavigate(); // ✅ substitui useHistory

  const taskToEdit = tasks.find(t => t.id === parseInt(id));

  const handleEdit = (updatedTask) => {
    editTask(updatedTask);
    navigate('/'); // ✅ substitui history.push('/')
  };

  return <TaskForm onSubmit={handleEdit} initialData={taskToEdit} />;
};

export default EditTask;
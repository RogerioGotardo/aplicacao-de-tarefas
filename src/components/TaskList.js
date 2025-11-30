// src/components/TaskList.js
import React, { useContext } from 'react';
import { TaskContext } from '../context/TaskContext';
import { Link } from 'react-router-dom';

const TaskList = () => {
  const { tasks, removeTask } = useContext(TaskContext);

  if (tasks.length === 0) {
    return <p>Nenhuma tarefa cadastrada.</p>;
  }

  return (
    <table className="task-table">
      <thead>
        <tr>
          <th>Tarefa</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        {tasks.map(task => (
          <tr key={task.id}>
            <td>{task.title}</td>
            <td>
              <Link to={`/edit-task/${task.id}`} className="btn-edit">Editar</Link>
              <button onClick={() => removeTask(task.id)} className="btn-delete">
                Excluir
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TaskList;
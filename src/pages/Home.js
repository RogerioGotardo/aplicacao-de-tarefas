import React from 'react';
import { Link } from 'react-router-dom';
import TaskList from '../components/TaskList';

const Home = () => {
  return (
    <div className="container">
      <h1 className="title">Lista de Tarefas</h1>
      <Link to="/add-task" className="btn-add">Adicionar Tarefa</Link>
      <TaskList />
    </div>
  );
};

export default Home;
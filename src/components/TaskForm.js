import React, { useState } from 'react';

const TaskForm = ({ onSubmit, initialData }) => {
  const [title, setTitle] = useState(initialData?.title || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ id: initialData?.id || Date.now(), title });
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Digite a tarefa"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <button type="submit">{initialData ? 'Salvar' : 'Adicionar'}</button>
    </form>
  );
};

export default TaskForm;
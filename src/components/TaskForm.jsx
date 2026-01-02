import { useState, useEffect } from 'react';
import { useTask } from '../context/TaskContext';
import { useNotification } from '../context/NotificationContext';
import { Button, Input, Select, Textarea } from './ui';

const TaskForm = ({ taskToEdit, onCancel }) => {
  const { addTask, updateTask } = useTask();
  const { showError } = useNotification();
  
  const getInitialData = () => {
    if (taskToEdit) {
      return {
        title: taskToEdit.title || '',
        description: taskToEdit.description || '',
        category: taskToEdit.category || 'Personnel',
        priority: taskToEdit.priority || 'Normale',
        status: taskToEdit.status || 'À faire',
        dueDate: taskToEdit.dueDate ? taskToEdit.dueDate.split('T')[0] : '',
      };
    }
    return {
      title: '',
      description: '',
      category: 'Personnel',
      priority: 'Normale',
      status: 'À faire',
      dueDate: '',
    };
  };

  const [formData, setFormData] = useState(getInitialData);

  useEffect(() => {
    setFormData(getInitialData());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [taskToEdit?.id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      showError('Le titre est obligatoire');
      return;
    }

    const taskData = {
      ...formData,
      dueDate: formData.dueDate || null,
    };

    if (taskToEdit) {
      updateTask(taskToEdit.id, taskData);
    } else {
      addTask(taskData);
    }

    setFormData({
      title: '',
      description: '',
      category: 'Personnel',
      priority: 'Normale',
      status: 'À faire',
      dueDate: '',
    });

    if (onCancel) {
      onCancel();
    }
  };

  const categoryOptions = [
    { value: 'Personnel', label: 'Personnel' },
    { value: 'Travail', label: 'Travail' },
    { value: 'Études', label: 'Études' },
    { value: 'Autre', label: 'Autre' },
  ];

  const priorityOptions = [
    { value: 'Faible', label: 'Faible' },
    { value: 'Normale', label: 'Normale' },
    { value: 'Urgente', label: 'Urgente' },
  ];

  const statusOptions = [
    { value: 'À faire', label: 'À faire' },
    { value: 'En cours', label: 'En cours' },
    { value: 'Terminée', label: 'Terminée' },
  ];

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl border border-gray-200 shadow-lg">
      <div className="bg-orange-100 rounded-lg px-4 py-3 mb-6">
        <h2 className="text-gray-800 font-semibold text-lg">
          {taskToEdit ? 'Modifier la tâche' : 'Nouvelle tâche'}
        </h2>
      </div>

      <div className="space-y-5">
        <Input
          label="Titre"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          placeholder="Entrez le titre de la tâche"
          required
        />

        <Textarea
          label="Description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Description de la tâche (optionnel)"
          rows={4}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Select
            label="Catégorie"
            name="category"
            value={formData.category}
            onChange={handleChange}
            options={categoryOptions}
          />

          <Select
            label="Priorité"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            options={priorityOptions}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Select
            label="Statut"
            name="status"
            value={formData.status}
            onChange={handleChange}
            options={statusOptions}
          />

          <Input
            label="Date limite"
            name="dueDate"
            type="date"
            value={formData.dueDate}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="flex gap-3 mt-8 pt-6 border-t border-gray-200">
        <button
          type="submit"
          className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200"
        >
          {taskToEdit ? 'Modifier la tâche' : 'Créer la tâche'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-3 px-6 rounded-lg transition-colors duration-200"
          >
            Annuler
          </button>
        )}
      </div>
    </form>
  );
};

export default TaskForm;


import { useState } from 'react';
import TaskItem from './TaskItem';
import TaskForm from './TaskForm';
import { useTask } from '../context/TaskContext';
import { PlusIcon } from '../icons';
import { Button } from './ui';

const TaskList = ({ filteredTasks }) => {
  const { tasks } = useTask();
  const [editingTask, setEditingTask] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const handleEdit = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleCancel = () => {
    setEditingTask(null);
    setShowForm(false);
  };

  const handleNewTask = () => {
    setEditingTask(null);
    setShowForm(true);
  };

  if (showForm) {
    return (
      <div>
        <TaskForm taskToEdit={editingTask} onCancel={handleCancel} />
      </div>
    );
  }

  return (
    <div>
      <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6 mb-6">
        <div className="flex justify-between items-center">
          <div>
            <div className="bg-orange-100 rounded-lg px-4 py-2 inline-block mb-2">
              <h2 className="text-gray-800 font-semibold text-lg">Liste des tâches</h2>
            </div>
            <p className="text-sm text-gray-600">
              {filteredTasks.length} {filteredTasks.length <= 1 ? 'tâche' : 'tâches'} {tasks.length !== filteredTasks.length && `sur ${tasks.length}`}
            </p>
          </div>
          <button
            onClick={handleNewTask}
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2.5 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2"
          >
            <PlusIcon className="w-4 h-4" />
            Nouvelle tâche
          </button>
        </div>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-gray-300 shadow-lg">
          <div className="max-w-md mx-auto">
            <p className="text-lg font-medium text-gray-800 mb-2">
              {tasks.length === 0
                ? "Aucune tâche pour le moment"
                : "Aucune tâche ne correspond aux filtres"}
            </p>
            <p className="text-sm text-gray-600 mb-6">
              {tasks.length === 0
                ? "Créez votre première tâche pour commencer à organiser votre travail !"
                : "Essayez de modifier vos filtres pour voir plus de résultats."}
            </p>
            {tasks.length === 0 && (
              <button
                onClick={handleNewTask}
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2.5 px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 mx-auto"
              >
                <PlusIcon className="w-4 h-4" />
                Créer ma première tâche
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTasks.map((task) => (
            <TaskItem key={task.id} task={task} onEdit={handleEdit} />
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskList;


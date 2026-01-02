import { useTask } from '../context/TaskContext';
import { EditIcon, DeleteIcon, WarningIcon } from '../icons';
import { Badge, Button } from './ui';
import { getPriorityBadgeVariant, getStatusBadgeVariant, formatDate, isOverdue, getStatusColor } from '../utils/taskUtils';

const TaskItem = ({ task, onEdit }) => {
  const { deleteTask } = useTask();

  const handleDelete = () => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
      deleteTask(task.id);
    }
  };

  const overdue = isOverdue(task.dueDate, task.status);

  return (
    <div className="group bg-white rounded-2xl border border-gray-200 p-6 hover:border-gray-300 hover:shadow-lg transition-all duration-200 shadow-lg">
      <div className="flex items-start justify-between mb-5">
        <div className="flex-1 min-w-0">
          <div className="flex items-start gap-4">
            <div className={`w-4 h-4 rounded-full ${getStatusColor(task.status)} mt-1.5 flex-shrink-0 shadow-lg`} title={task.status} />
            <div className="flex-1 min-w-0">
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2 line-clamp-2">
                {task.title}
              </h3>
              {task.description && (
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-2">
                  {task.description}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <Badge variant={getPriorityBadgeVariant(task.priority)}>
          {task.priority}
        </Badge>
        <Badge variant="category">
          {task.category}
        </Badge>
        <Badge variant={getStatusBadgeVariant(task.status)}>
          {task.status}
        </Badge>
      </div>

      <div className="space-y-2 mb-5 pb-5 border-b-2 border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-500 dark:text-gray-400">Date limite:</span>
          <span className={`font-medium ${overdue ? 'text-red-600 dark:text-red-400' : 'text-gray-700 dark:text-gray-300'}`}>
            {formatDate(task.dueDate)}
            {overdue && (
              <span className="ml-2 inline-flex items-center gap-1">
                <WarningIcon className="w-3.5 h-3.5" />
                En retard
              </span>
            )}
          </span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-500 dark:text-gray-400">Créé le:</span>
          <span className="text-gray-700 dark:text-gray-300 font-medium">
            {formatDate(task.createdAt)}
          </span>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onEdit(task)}
          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-2 px-4 rounded-lg transition-colors text-sm flex items-center justify-center gap-2"
        >
          <EditIcon className="w-4 h-4" />
          Modifier
        </button>
        <button
          onClick={handleDelete}
          className="flex-1 bg-red-50 hover:bg-red-100 text-red-700 font-medium py-2 px-4 rounded-lg transition-colors text-sm flex items-center justify-center gap-2"
        >
          <DeleteIcon className="w-4 h-4" />
          Supprimer
        </button>
      </div>
    </div>
  );
};

export default TaskItem;


import { useMemo } from 'react';
import { useTask } from '../context/TaskContext';
import { TaskIcon, CheckIcon, ClockIcon, ListIcon } from '../icons';

const DashboardStats = () => {
  const { tasks } = useTask();

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === 'Terminée').length;
    const inProgress = tasks.filter((t) => t.status === 'En cours').length;
    const todo = tasks.filter((t) => t.status === 'À faire').length;
    const progressPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    return {
      total,
      completed,
      inProgress,
      todo,
      progressPercentage,
    };
  }, [tasks]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <TaskIcon className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-800 mb-2">
            {stats.total}
          </div>
          <div className="text-sm font-medium text-gray-600">
            Total des tâches
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <CheckIcon className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-800 mb-2">
            {stats.completed}
          </div>
          <div className="text-sm font-medium text-gray-600">
            Tâches terminées
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <ClockIcon className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-800 mb-2">
            {stats.inProgress}
          </div>
          <div className="text-sm font-medium text-gray-600">
            En cours
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <ListIcon className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-800 mb-2">
            {stats.todo}
          </div>
          <div className="text-sm font-medium text-gray-600">
            À faire
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">
            Progression globale
          </h3>
          <span className="text-sm font-medium text-gray-600">
            {stats.completed} / {stats.total} ({stats.progressPercentage}%)
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div
            className="bg-orange-500 h-3 rounded-full transition-all duration-700 ease-out"
            style={{ width: `${stats.progressPercentage}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default DashboardStats;


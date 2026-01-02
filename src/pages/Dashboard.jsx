import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTask } from '../context/TaskContext';
import Filters from '../components/Filters';
import TaskList from '../components/TaskList';
import DashboardStats from '../components/DashboardStats';
import { TaskIcon, LogoutIcon } from '../icons';
import { Button } from '../components/ui';

const Dashboard = () => {
  const { user, tasks, logout } = useTask();
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    priority: '',
    category: '',
  });

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        filters.search === '' ||
        task.title.toLowerCase().includes(filters.search.toLowerCase());
      const matchesStatus = filters.status === '' || task.status === filters.status;
      const matchesPriority =
        filters.priority === '' || task.priority === filters.priority;
      const matchesCategory =
        filters.category === '' || task.category === filters.category;

      return (
        matchesSearch && matchesStatus && matchesPriority && matchesCategory
      );
    });
  }, [tasks, filters]);

  const handleLogout = () => {
    if (window.confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
      logout();
      navigate('/');
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-orange-50/50">
      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg shadow-blue-500/20">
                <TaskIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-800">
                  To-Do App
                </h1>
                <p className="text-sm text-gray-600 mt-0.5">
                  Bienvenue, <span className="font-semibold text-gray-800">{user.username}</span>
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <LogoutIcon className="w-4 h-4" />
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <section>
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
            <div className="bg-orange-100 rounded-lg px-4 py-3 mb-4">
              <h2 className="text-gray-800 font-semibold text-lg">Tableau de bord</h2>
            </div>
            <p className="text-sm text-gray-600">
              Vue d'ensemble de vos tâches et de votre productivité
            </p>
          </div>
          <DashboardStats />
        </section>

        <section>
          <Filters onFilterChange={setFilters} />
        </section>

        <section>
          <TaskList filteredTasks={filteredTasks} />
        </section>
      </main>
    </div>
  );
};

export default Dashboard;


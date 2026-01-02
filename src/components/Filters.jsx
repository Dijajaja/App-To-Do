import { useState } from 'react';
import { SearchIcon } from '../icons';
import { Input, Select, Button } from './ui';

const Filters = ({ onFilterChange }) => {
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    priority: '',
    category: '',
  });

  const handleChange = (name, value) => {
    const newFilters = {
      ...filters,
      [name]: value,
    };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    const clearedFilters = {
      search: '',
      status: '',
      priority: '',
      category: '',
    };
    setFilters(clearedFilters);
    onFilterChange(clearedFilters);
  };

  const statusOptions = [
    { value: '', label: 'Tous les statuts' },
    { value: 'À faire', label: 'À faire' },
    { value: 'En cours', label: 'En cours' },
    { value: 'Terminée', label: 'Terminée' },
  ];

  const priorityOptions = [
    { value: '', label: 'Toutes les priorités' },
    { value: 'Faible', label: 'Faible' },
    { value: 'Normale', label: 'Normale' },
    { value: 'Urgente', label: 'Urgente' },
  ];

  const categoryOptions = [
    { value: '', label: 'Toutes les catégories' },
    { value: 'Personnel', label: 'Personnel' },
    { value: 'Travail', label: 'Travail' },
    { value: 'Études', label: 'Études' },
    { value: 'Autre', label: 'Autre' },
  ];

  const hasActiveFilters = filters.search || filters.status || filters.priority || filters.category;

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <div className="bg-orange-100 rounded-lg px-4 py-2">
          <div className="flex items-center gap-2">
            <SearchIcon className="w-5 h-5 text-gray-700" />
            <h3 className="text-gray-800 font-semibold text-lg">
              Filtres et recherche
            </h3>
          </div>
        </div>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Réinitialiser
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Input
          label="Recherche par titre"
          name="search"
          type="text"
          value={filters.search}
          onChange={(e) => handleChange('search', e.target.value)}
          placeholder="Rechercher une tâche..."
          icon={SearchIcon}
        />

        <Select
          label="Statut"
          name="status"
          value={filters.status}
          onChange={(e) => handleChange('status', e.target.value)}
          options={statusOptions}
        />

        <Select
          label="Priorité"
          name="priority"
          value={filters.priority}
          onChange={(e) => handleChange('priority', e.target.value)}
          options={priorityOptions}
        />

        <Select
          label="Catégorie"
          name="category"
          value={filters.category}
          onChange={(e) => handleChange('category', e.target.value)}
          options={categoryOptions}
        />
      </div>
    </div>
  );
};

export default Filters;


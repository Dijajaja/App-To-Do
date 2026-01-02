export const getPriorityBadgeVariant = (priority) => {
  switch (priority) {
    case 'Urgente':
      return 'urgent';
    case 'Normale':
      return 'normal';
    case 'Faible':
      return 'low';
    default:
      return 'default';
  }
};

export const getStatusBadgeVariant = (status) => {
  switch (status) {
    case 'Terminée':
      return 'completed';
    case 'En cours':
      return 'inProgress';
    case 'À faire':
      return 'todo';
    default:
      return 'default';
  }
};

export const formatDate = (dateString) => {
  if (!dateString) return 'Aucune date';
  const date = new Date(dateString);
  return date.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

export const isOverdue = (dueDate, status) => {
  if (!dueDate || status === 'Terminée') return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dueDate);
  due.setHours(0, 0, 0, 0);
  return due < today;
};

export const getStatusColor = (status) => {
  switch (status) {
    case 'Terminée':
      return 'bg-emerald-500';
    case 'En cours':
      return 'bg-blue-500';
    case 'À faire':
      return 'bg-gray-400';
    default:
      return 'bg-gray-400';
  }
};


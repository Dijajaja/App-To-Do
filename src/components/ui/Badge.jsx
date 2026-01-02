const Badge = ({ children, variant = 'default', className = '' }) => {
  const variants = {
    urgent: 'bg-red-50 text-red-800 border border-red-200',
    normal: 'bg-yellow-50 text-yellow-800 border border-yellow-200',
    low: 'bg-green-50 text-green-800 border border-green-200',
    completed: 'bg-emerald-50 text-emerald-800 border border-emerald-200',
    inProgress: 'bg-blue-50 text-blue-800 border border-blue-200',
    todo: 'bg-gray-100 text-gray-800 border border-gray-300',
    category: 'bg-orange-50 text-orange-800 border border-orange-200',
    default: 'bg-gray-100 text-gray-800 border border-gray-300',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium ${variants[variant] || variants.default} ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;


const StatCard = ({ label, value, icon: Icon, className = '' }) => {
  return (
    <div className={`bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        {Icon && (
          <div className="p-3 bg-gradient-to-br from-gray-500 to-gray-600 rounded-xl shadow-lg">
            <Icon className="w-6 h-6 text-white" />
          </div>
        )}
      </div>
      <div className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">
        {value}
      </div>
      <div className="text-sm font-medium text-gray-600 dark:text-gray-400">
        {label}
      </div>
    </div>
  );
};

export default StatCard;


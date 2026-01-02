import { useEffect, useState } from 'react';
import { CheckIcon, WarningIcon, DeleteIcon } from '../icons';

const Notification = ({ message, type, id, onDismiss }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => onDismiss(id), 300);
    }, 3000);

    return () => clearTimeout(timer);
  }, [id, onDismiss]);

  const getColors = () => {
    switch (type) {
      case 'success':
        return 'bg-emerald-500 text-white';
      case 'error':
        return 'bg-red-500 text-white';
      case 'info':
        return 'bg-blue-500 text-white';
      case 'confirm':
        return 'bg-amber-500 text-white';
      default:
        return 'bg-gray-700 text-white';
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckIcon className="w-5 h-5" />;
      case 'error':
      case 'confirm':
        return <WarningIcon className="w-5 h-5" />;
      default:
        return null;
    }
  };

  return (
    <div
      className={`p-4 rounded-lg shadow-lg flex items-center gap-3 transition-all duration-300 ${getColors()} ${
        isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
      }`}
      style={{ zIndex: 1000 }}
    >
      {getIcon()}
      <span className="font-medium text-sm">{message}</span>
      <button onClick={() => onDismiss(id)} className="ml-auto p-1 rounded-full hover:bg-white/20 transition-colors">
        <DeleteIcon className="w-4 h-4" />
      </button>
    </div>
  );
};

export default Notification;


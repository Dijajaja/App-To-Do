import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getUser, saveUser, getTasks, saveTasks, clearUser as clearUserStorage } from '../utils/localStorage';
import { useNotification } from './NotificationContext';

const TaskContext = createContext();

export const useTask = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTask must be used within a TaskProvider');
  }
  return context;
};

export const TaskProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showNotification } = useNotification();

  useEffect(() => {
    try {
      const savedUser = getUser();
      if (savedUser) {
        setUser(savedUser);
        const savedTasks = getTasks(savedUser.id);
        setTasks(savedTasks);
      }
    } catch (error) {
      console.error("Failed to load user or tasks from localStorage:", error);
      showNotification('Erreur lors du chargement des données.', 'error');
    } finally {
      setLoading(false);
    }
  }, [showNotification]);

  useEffect(() => {
    if (user) {
      saveTasks(tasks);
    }
  }, [tasks, user]);

  const login = useCallback((username) => {
    const newUser = {
      
      id: Date.now().toString(),
      username: username,
      createdAt: new Date().toISOString(),
    };
    setUser(newUser);
    saveUser(newUser);
    setTasks([]);
    showNotification(`Bienvenue, ${username}!`, 'success');
  }, [showNotification]);

  const logout = useCallback(() => {
    setUser(null);
    setTasks([]);
    clearUserStorage();
    showNotification('Vous avez été déconnecté.', 'info');
  }, [showNotification]);

  const addTask = useCallback((taskData) => {
    if (!user) {
      showNotification('Veuillez vous connecter pour ajouter une tâche.', 'error');
      return null;
    }
    const newTask = {
      id: Date.now().toString(),
      userId: user.id,
      title: taskData.title,
      description: taskData.description || '',
      category: taskData.category || 'Personnel',
      priority: taskData.priority || 'Normale',
      status: taskData.status || 'À faire',
      createdAt: new Date().toISOString(),
      dueDate: taskData.dueDate || null,
    };
    setTasks((prevTasks) => [...prevTasks, newTask]);
    showNotification('Tâche ajoutée avec succès!', 'success');
    return newTask;
  }, [user, showNotification]);

  const updateTask = useCallback((taskId, updatedData) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, ...updatedData } : task
      )
    );
    showNotification('Tâche mise à jour!', 'success');
  }, [showNotification]);

  const deleteTask = useCallback((taskId) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
    showNotification('Tâche supprimée!', 'info');
  }, [showNotification]);

  const getTaskById = useCallback((taskId) => {
    return tasks.find((task) => task.id === taskId);
  }, [tasks]);

  const value = {
    user,
    tasks,
    loading,
    login,
    logout,
    addTask,
    updateTask,
    deleteTask,
    getTaskById,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};


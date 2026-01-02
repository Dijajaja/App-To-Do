const USER_KEY = 'todo_user';
const TASKS_KEY = 'todo_tasks';

export const getUser = () => {
  try {
    const user = localStorage.getItem(USER_KEY);
    return user ? JSON.parse(user) : null;
  } catch (error) {
    if (import.meta.env.DEV) {
      console.error('Error getting user from localStorage:', error);
    }
    return null;
  }
};

export const saveUser = (user) => {
  try {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch (error) {
    if (import.meta.env.DEV) {
      console.error('Error saving user to localStorage:', error);
    }
  }
};

export const getTasks = (userId) => {
  try {
    const allTasks = localStorage.getItem(TASKS_KEY);
    if (!allTasks) return [];
    
    const tasks = JSON.parse(allTasks);
    return tasks.filter(task => task.userId === userId);
  } catch (error) {
    if (import.meta.env.DEV) {
      console.error('Error getting tasks from localStorage:', error);
    }
    return [];
  }
};

export const saveTasks = (tasks) => {
  try {
    const allTasks = localStorage.getItem(TASKS_KEY);
    let allTasksArray = allTasks ? JSON.parse(allTasks) : [];
    
    // Obtenir l'userId depuis les tâches ou depuis l'utilisateur sauvegardé
    let userId = null;
    if (tasks.length > 0) {
      userId = tasks[0].userId;
    } else {
      // Si pas de tâches, récupérer l'userId de l'utilisateur sauvegardé
      const savedUser = getUser();
      if (savedUser) {
        userId = savedUser.id;
      }
    }
    
    if (userId) {
      // Supprimer toutes les tâches de cet utilisateur
      allTasksArray = allTasksArray.filter(task => task.userId !== userId);
      // Ajouter les nouvelles tâches (peut être un tableau vide)
      if (tasks.length > 0) {
        allTasksArray = [...allTasksArray, ...tasks];
      }
      localStorage.setItem(TASKS_KEY, JSON.stringify(allTasksArray));
    }
  } catch (error) {
    if (import.meta.env.DEV) {
      console.error('Error saving tasks to localStorage:', error);
    }
  }
};

export const clearUser = () => {
  try {
    localStorage.removeItem(USER_KEY);
  } catch (error) {
    if (import.meta.env.DEV) {
      console.error('Error clearing user from localStorage:', error);
    }
  }
};


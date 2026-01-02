import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTask } from '../context/TaskContext';
import { useNotification } from '../context/NotificationContext';
import { TaskIcon, LockIcon, EditNoteIcon, DashboardIcon } from '../icons';

const Login = () => {
  const [username, setUsername] = useState('');
  const { login } = useTask();
  const navigate = useNavigate();
  const { showError } = useNotification();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedUsername = username.trim();
    if (trimmedUsername) {
      login(trimmedUsername);
      navigate('/dashboard');
    } else {
      showError('Veuillez entrer un nom d\'utilisateur');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-orange-50/50 px-4 py-12">
      <div className="w-full max-w-6xl">
        {/* Formulaire à deux colonnes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-2xl overflow-hidden shadow-lg">
          {/* Colonne gauche - Informations générales */}
          <div className="bg-white p-8 md:p-10">
            {/* Logo et nom de compagnie */}
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                <TaskIcon className="w-5 h-5 text-white" />
              </div>
              <span className="text-gray-800 font-semibold text-lg">To-Do App</span>
            </div>

            {/* Bandeau avec titre */}
            <div className="bg-orange-100 rounded-lg px-4 py-3 mb-8">
              <h2 className="text-gray-800 font-semibold text-lg">Informations générales</h2>
            </div>

            {/* Formulaire */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <input
                  type="text"
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Nom d'utilisateur"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
                  required
                  autoFocus
                />
              </div>

              {/* Section radio buttons */}
              <div className="pt-2">
                <p className="text-sm font-medium text-gray-700 mb-3">Comment avez-vous entendu parler de nous ?</p>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="source"
                      value="social"
                      defaultChecked
                      className="w-4 h-4 text-orange-500 border-gray-300 focus:ring-orange-500"
                    />
                    <span className="text-sm text-gray-700">Réseaux sociaux</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="source"
                      value="family"
                      className="w-4 h-4 text-orange-500 border-gray-300 focus:ring-orange-500"
                    />
                    <span className="text-sm text-gray-700">Famille</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="source"
                      value="ad"
                      className="w-4 h-4 text-orange-500 border-gray-300 focus:ring-orange-500"
                    />
                    <span className="text-sm text-gray-700">Publicité</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="source"
                      value="other"
                      className="w-4 h-4 text-orange-500 border-gray-300 focus:ring-orange-500"
                    />
                    <span className="text-sm text-gray-700">Autre</span>
                  </label>
                </div>
              </div>

              {/* Bouton de soumission */}
              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 mt-6"
              >
                Commencer
              </button>
            </form>
          </div>

          {/* Colonne droite - Détails de connexion */}
          <div className="bg-gray-100 p-8 md:p-10">
            {/* Logo et nom de compagnie */}
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                <TaskIcon className="w-5 h-5 text-white" />
              </div>
              <span className="text-gray-800 font-semibold text-lg">To-Do App</span>
            </div>

            {/* Bandeau avec titre */}
            <div className="bg-orange-100 rounded-lg px-4 py-3 mb-8">
              <h2 className="text-gray-800 font-semibold text-lg">Détails de connexion</h2>
            </div>

            {/* Section d'informations avec icônes */}
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-lg font-semibold text-gray-800 mb-6">
                Comment utiliser l'application ?
              </h3>
              
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center mt-0.5">
                    <LockIcon className="w-5 h-5 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-gray-800 mb-1">
                      Session sécurisée
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Votre compte et vos données sont sauvegardés localement dans votre navigateur. Aucune information n'est envoyée sur internet. Vous pouvez utiliser l'application en toute confidentialité.
                    </p>
                  </div>
                </li>
                
                <li className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center mt-0.5">
                    <EditNoteIcon className="w-5 h-5 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-gray-800 mb-1">
                      Gestion de tâches
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Cliquez sur "Nouvelle tâche" pour créer une tâche. Vous pouvez définir un titre, une description, une catégorie (Personnel, Travail, Études), une priorité (Faible, Normale, Urgente) et une date limite. Modifiez ou supprimez vos tâches à tout moment.
                    </p>
                  </div>
                </li>
                
                <li className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center mt-0.5">
                    <DashboardIcon className="w-5 h-5 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-gray-800 mb-1">
                      Suivi de productivité
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Le tableau de bord affiche vos statistiques : nombre total de tâches, tâches terminées, en cours et à faire. Utilisez les filtres pour rechercher par titre, statut, priorité ou catégorie. La barre de progression montre votre avancement global.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;


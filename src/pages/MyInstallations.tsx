import appsData from '../data/apps.json';
import { useInstallApp } from '../hooks/useInstallApp';
import { Link } from 'react-router-dom';
import { FaTrash, FaCheckCircle } from 'react-icons/fa';

const MyInstallations = () => {
  const { installedApps, uninstallApp } = useInstallApp();
  
  const myApps = appsData.filter(app => installedApps.includes(app.id));

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-teal-600 flex items-center gap-3">
          <FaCheckCircle className="text-green-500" />
          My Installations
        </h1>
        <span className="bg-gray-100 text-gray-700 py-1 px-4 rounded-full font-medium">
          {myApps.length} Apps
        </span>
      </div>

      {myApps.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border border-gray-100 shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">No apps installed yet</h2>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">Discover and install your favorite apps from our collection. They will magically appear here!</p>
          <Link 
            to="/apps" 
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-md hover:shadow-lg inline-block"
          >
            Browse Apps
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {myApps.map(app => (
            <div key={app.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col sm:flex-row items-center gap-6 hover:shadow-md transition-shadow relative group">
              <Link to={`/apps/${app.id}`} className="flex-shrink-0">
                <img src={app.image} alt={app.title} className="w-24 h-24 rounded-2xl object-cover shadow-sm group-hover:scale-105 transition-transform" />
              </Link>
              
              <div className="flex-grow min-w-0 text-center sm:text-left pt-2 sm:pt-0">
                <Link to={`/apps/${app.id}`}>
                  <h3 className="font-bold text-xl text-gray-900 truncate hover:text-blue-600 transition-colors">{app.title}</h3>
                </Link>
                <p className="text-sm text-gray-500 mb-2">{app.companyName}</p>
                <div className="flex items-center justify-center sm:justify-start gap-4">
                  <span className="text-xs font-semibold bg-gray-100 text-gray-600 py-1 px-3 rounded-md">{app.size} MB</span>
                  <span className="text-xs font-semibold bg-green-50 text-green-600 py-1 px-3 rounded-md">{app.ratingAvg} ★</span>
                </div>
              </div>
              
              <button 
                onClick={() => uninstallApp(app.id)}
                className="mt-4 sm:mt-0 w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-red-50 text-red-500 hover:bg-red-500 hover:text-white font-semibold transition-all focus:outline-none"
                title="Uninstall App"
              >
                <FaTrash /> <span className="sm:hidden">Uninstall</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyInstallations;

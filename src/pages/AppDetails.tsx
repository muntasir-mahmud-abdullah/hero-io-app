import { useParams, Navigate } from 'react-router-dom';
import appsData from '../data/apps.json';
import { useInstallApp } from '../hooks/useInstallApp';
import { FaStar, FaDownload, FaDatabase, FaCommentAlt, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';

const formatNumber = (num: number) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num;
};

const AppDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { installApp, uninstallApp, isInstalled } = useInstallApp();

  const numericId = Number(id);
  const app = !id || Number.isNaN(numericId) ? undefined : appsData.find(a => a.id === numericId);

  if (!app) {
    return <Navigate to="/not-found" replace />;
  }

  const installed = isInstalled(app.id);
  const maxRatingCount = Math.max(...app.ratings.map(r => r.count));

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 bg-white p-8 rounded-3xl shadow-sm border border-gray-100 mb-8">
        <img 
          src={app.image} 
          alt={app.title} 
          className="w-40 h-40 rounded-3xl shadow-lg border border-gray-100 object-cover" 
        />
        
        <div className="flex-grow text-center md:text-left flex flex-col items-center md:items-start">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{app.title}</h1>
          <p className="text-xl text-blue-600 font-medium mb-4">{app.companyName}</p>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-6 mb-6">
            <div className="flex items-center text-gray-700">
              <FaStar className="text-yellow-400 mr-2 text-xl" />
              <span className="font-bold text-lg">{app.ratingAvg.toFixed(1)}</span>
            </div>
            <div className="flex items-center text-gray-700">
              <FaDownload className="text-green-500 mr-2 text-xl" />
              <span className="font-bold text-lg">{formatNumber(app.downloads)}</span>
            </div>
            <div className="flex items-center text-gray-700">
              <FaDatabase className="text-gray-400 mr-2 text-xl" />
              <span className="font-bold text-lg">{app.size} MB</span>
            </div>
            <div className="flex items-center text-gray-700">
              <FaCommentAlt className="text-purple-500 mr-2 text-xl" />
              <span className="font-bold text-lg">{formatNumber(app.reviews)} Reviews</span>
            </div>
          </div>
          
          {installed ? (
            <div className="flex gap-4 w-full md:w-auto mt-auto">
              <button 
                onClick={() => uninstallApp(app.id)}
                className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-red-50 text-red-600 font-semibold py-3 px-8 rounded-xl hover:bg-red-100 transition-colors border border-red-200"
              >
                <FaExclamationCircle /> Uninstall
              </button>
              <button disabled className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-gray-100 text-gray-500 font-semibold py-3 px-8 rounded-xl cursor-not-allowed">
                <FaCheckCircle className="text-green-500" /> Installed
              </button>
            </div>
          ) : (
            <button 
              onClick={() => installApp(app.id)}
              className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-12 rounded-xl text-lg shadow-md hover:shadow-xl transition-all"
            >
              Install Application
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Description Section */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">About this App</h2>
            <p className="text-gray-700 leading-relaxed text-lg whitespace-pre-line">
              {app.description}
            </p>
          </div>
        </div>

        {/* Ratings Chart */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 h-fit">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">Ratings & Reviews</h2>
          
          <div className="flex items-center gap-6 mb-8">
            <div className="text-5xl font-black text-gray-900">{app.ratingAvg.toFixed(1)}</div>
            <div className="flex flex-col">
              <div className="flex text-yellow-400 mb-1 text-xl">
                {[1, 2, 3, 4, 5].map(star => (
                  <FaStar key={star} className={star <= Math.round(app.ratingAvg) ? 'text-yellow-400' : 'text-gray-200'} />
                ))}
              </div>
              <span className="text-sm text-gray-500 font-medium">{formatNumber(app.reviews)} total</span>
            </div>
          </div>

          <div className="space-y-4">
            {/* Reverse array to show 5 stars at top */}
            {[...app.ratings].reverse().map((rating, idx) => (
              <div key={idx} className="flex items-center text-sm">
                <span className="w-16 font-medium text-gray-700">{rating.name}</span>
                <div className="w-full h-3 mx-4 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-500 rounded-full"
                    style={{ width: `${maxRatingCount > 0 ? (rating.count / maxRatingCount) * 100 : 0}%` }}
                  />
                </div>
                <span className="w-12 text-right text-gray-500 text-xs font-medium">{formatNumber(rating.count)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppDetails;

import { Link } from 'react-router-dom';
import { FaDownload, FaStar } from 'react-icons/fa';

interface AppCardProps {
  app: {
    id: number;
    title: string;
    image: string;
    downloads: number;
    ratingAvg: number;
    companyName: string;
  };
}

const formatNumber = (num: number) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num;
};

const AppCard = ({ app }: AppCardProps) => {
  return (
    <Link to={`/apps/${app.id}`} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group flex flex-col h-full border border-gray-100">
      <div className="p-5 flex flex-col items-center flex-grow">
        <div className="w-24 h-24 mb-4 rounded-2xl overflow-hidden shadow-sm group-hover:scale-105 transition-transform duration-300">
          <img src={app.image} alt={app.title} className="w-full h-full object-cover" />
        </div>
        <h3 className="font-bold text-lg text-gray-900 group-hover:text-primary transition-colors text-center">{app.title}</h3>
        <p className="text-xs text-gray-500 mb-4">{app.companyName}</p>
        
        <div className="mt-auto w-full flex justify-between items-center text-sm font-medium pt-4 border-t border-gray-50">
          <div className="flex items-center text-gray-600">
            <FaStar className="text-yellow-400 mr-1" />
            {app.ratingAvg.toFixed(1)}
          </div>
          <div className="flex items-center text-gray-600">
            <FaDownload className="text-primary mr-1" />
            {formatNumber(app.downloads)}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default AppCard;

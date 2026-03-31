import { useEffect, useState } from 'react';
import { FaApple, FaGooglePlay, FaMobileAlt, FaStar, FaUsers } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import AppCard from '../components/AppCard';
import Loader from '../components/Loader';
import appsData from '../data/apps.json';

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [apps, setApps] = useState<typeof appsData>([]);

  useEffect(() => {
    // Simulate navigation/loading delay
    const timer = setTimeout(() => {
      setApps(appsData.slice(0, 8));
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <div className="min-h-[70vh] flex items-center"><Loader /></div>;

  return (
    <div className="w-full">
      {/* Banner Section */}
      <section className="bg-gradient-to-r from-blue-50 to-indigo-50 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
            Discover Your Next <span className="text-primary">Favorite App</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Explore thousands of meticulously curated applications. From productivity to entertainment, we have everything you need to enhance your digital life.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="https://apple.com/app-store" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 bg-gray-900 text-white px-8 py-3 rounded-xl hover:bg-gray-800 transition-colors shadow-lg shadow-gray-200">
              <FaApple className="text-2xl" />
              <div className="text-left">
                <div className="text-xs opacity-80">Download on the</div>
                <div className="font-semibold text-lg leading-tight">App Store</div>
              </div>
            </a>
            <a href="https://play.google.com/store" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 bg-white text-gray-900 border border-gray-200 px-8 py-3 rounded-xl hover:bg-gray-50 transition-colors shadow-lg shadow-indigo-50">
              <FaGooglePlay className="text-2xl text-green-500" />
              <div className="text-left">
                <div className="text-xs opacity-80">GET IT ON</div>
                <div className="font-semibold text-lg leading-tight">Google Play</div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-6 transform hover:-translate-y-1 transition-transform">
            <div className="bg-blue-100 p-4 rounded-full text-primary">
              <FaMobileAlt size={32} />
            </div>
            <div>
              <h4 className="text-3xl font-bold text-gray-900">1250+</h4>
              <p className="text-gray-500 font-medium mt-1">Apps Available</p>
            </div>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-6 transform hover:-translate-y-1 transition-transform">
            <div className="bg-green-100 p-4 rounded-full text-green-600">
              <FaUsers size={32} />
            </div>
            <div>
              <h4 className="text-3xl font-bold text-gray-900">15M+</h4>
              <p className="text-gray-500 font-medium mt-1">Active Users</p>
            </div>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-6 transform hover:-translate-y-1 transition-transform">
            <div className="bg-yellow-100 p-4 rounded-full text-yellow-500">
              <FaStar size={32} />
            </div>
            <div>
              <h4 className="text-3xl font-bold text-gray-900">4.8/5</h4>
              <p className="text-gray-500 font-medium mt-1">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Top Apps Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-gray-50 rounded-3xl mb-16">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Top Apps</h2>
            <p className="text-gray-500">Discover the most popular applications this week</p>
          </div>
          <Link to="/apps" className="bg-white text-primary font-medium px-6 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-primary transition-colors hidden sm:block">
            Show All
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {apps.map(app => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
        
        <div className="mt-8 text-center sm:hidden">
          <Link to="/apps" className="inline-block bg-white text-primary font-medium px-8 py-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors w-full">
            Show All
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;

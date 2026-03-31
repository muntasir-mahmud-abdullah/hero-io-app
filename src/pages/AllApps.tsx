import { useState, useMemo } from 'react';
import AppCard from '../components/AppCard';
import appsData from '../data/apps.json';
import { FaSearch, FaSortAmountDown } from 'react-icons/fa';

const AllApps = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('rating-high');

  const filteredAndSortedApps = useMemo(() => {
    let result = appsData;

    // Filter by search term
    if (searchTerm) {
      result = result.filter(app => 
        app.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort
    return [...result].sort((a, b) => {
      switch (sortBy) {
        case 'rating-high':
          return b.ratingAvg - a.ratingAvg;
        case 'rating-low':
          return a.ratingAvg - b.ratingAvg;
        case 'downloads-high':
          return b.downloads - a.downloads;
        case 'size-large':
          return b.size - a.size;
        case 'size-small':
          return a.size - b.size;
        case 'title-asc':
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });
  }, [searchTerm, sortBy]);

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">All Applications</h1>
        
        <div className="flex flex-col sm:flex-row w-full md:w-auto gap-4">
          <div className="relative flex-grow md:w-64">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search apps..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm"
            />
          </div>
          
          <div className="relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
              <FaSortAmountDown />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full sm:w-48 pl-10 pr-8 py-2 border border-gray-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer shadow-sm bg-white"
            >
              <option value="rating-high">Highest Rated</option>
              <option value="rating-low">Lowest Rated</option>
              <option value="downloads-high">Most Downloads</option>
              <option value="size-large">Largest Size</option>
              <option value="size-small">Smallest Size</option>
              <option value="title-asc">Name (A-Z)</option>
            </select>
          </div>
        </div>
      </div>

      {filteredAndSortedApps.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-2xl border border-gray-100">
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">No apps found</h2>
          <p className="text-gray-500">Try adjusting your search criteria</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredAndSortedApps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      )}
    </div>
  );
};

export default AllApps;

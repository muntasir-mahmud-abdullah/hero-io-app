import { NavLink, Link } from 'react-router-dom';
import { FaGithub } from 'react-icons/fa';

const Header = () => {
  return (
    <header className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.png" alt="Hero IO Logo" className="h-10 w-auto" />
          <span className="font-bold text-xl text-primary">Hero IO</span>
        </Link>
        
        <nav className="hidden md:flex space-x-8">
          <NavLink 
            to="/" 
            className={({isActive}) => 
              `text-gray-600 hover:text-primary px-3 py-2 rounded-md font-medium transition-colors ${isActive ? 'text-primary border-b-2 border-primary' : ''}`
            }
          >
            Home
          </NavLink>
          <NavLink 
            to="/apps" 
            className={({isActive}) => 
              `text-gray-600 hover:text-primary px-3 py-2 rounded-md font-medium transition-colors ${isActive ? 'text-primary border-b-2 border-primary' : ''}`
            }
          >
            Apps
          </NavLink>
          <NavLink 
            to="/installation" 
            className={({isActive}) => 
              `text-gray-600 hover:text-primary px-3 py-2 rounded-md font-medium transition-colors ${isActive ? 'text-primary border-b-2 border-primary' : ''}`
            }
          >
            Installation
          </NavLink>
        </nav>

        <div>
          <a href="https://github.com/your-username" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors font-medium">
            <FaGithub />
            <span>Contribution</span>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;

import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-blue-900 to-teal-900 border-b border-blue-800">
      <div className="px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <Zap className="h-8 w-8 text-yellow-400" />
          <span className="text-xl font-bold text-white">
            Novatidesolution
          </span>
        </Link>
      </div>
    </header>
  );
};

export default Header;

import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-sm border-b-4 border-black">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group cursor-pointer">
            <img src="/codeNEST_logo.png" alt="CodeNEST" className="w-12 h-12" />
            <span className="text-2xl font-black text-black">
              Code<span className="text-gray-600">NEST</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className={`font-bold transition-colors hover:scale-110 inline-block ${
                location.pathname === '/' ? 'text-black' : 'text-gray-600 hover:text-black'
              }`}
            >
              Home
            </Link>
            <a href="/#about" className="text-black font-bold hover:text-gray-600 transition-colors hover:scale-110 inline-block">
              About
            </a>
            <Link
              to="/events"
              className={`font-bold transition-colors hover:scale-110 inline-block ${
                location.pathname === '/events' ? 'text-black' : 'text-gray-600 hover:text-black'
              }`}
            >
              Events
            </Link>
            <a href="#team" className="text-black font-bold hover:text-gray-600 transition-colors hover:scale-110 inline-block">
              Team
            </a>
            <button className="px-6 py-2 bg-black text-white rounded-full font-bold hover:scale-110 transition-all duration-300 hover:-rotate-2 border-3 border-black">
              Join Us
            </button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-10 h-10 bg-black rounded-lg flex items-center justify-center"
          >
            {isOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
            )}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4">
            <Link to="/" className="block text-black font-bold hover:text-gray-600 transition-colors">
              Home
            </Link>
            <a href="/#about" className="block text-black font-bold hover:text-gray-600 transition-colors">
              About
            </a>
            <Link to="/events" className="block text-black font-bold hover:text-gray-600 transition-colors">
              Events
            </Link>
            <a href="#team" className="block text-black font-bold hover:text-gray-600 transition-colors">
              Team
            </a>
            <button className="w-full px-6 py-2 bg-black text-white rounded-full font-bold border-3 border-black">
              Join Us
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

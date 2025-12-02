import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem('token');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { itemCount } = useCart();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
    setIsMenuOpen(false);
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-gray-800 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <button
            onClick={() => handleNavigation('/')}
            className="font-bold text-lg sm:text-2xl hover:text-gray-300 transition"
          >
            🛍️ Marketplace
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => handleNavigation('/products')}
              className="hover:text-gray-300 transition text-sm lg:text-base"
            >
              Products
            </button>
          </div>

          {/* Right Section - Cart and Auth Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {isLoggedIn && (
              <button
                onClick={() => handleNavigation('/cart')}
                className="relative hover:text-gray-300 transition text-sm lg:text-base"
              >
                🛒 Cart
                {itemCount > 0 && (
                  <span className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </button>
            )}
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition text-sm lg:text-base"
              >
                Logout
              </button>
            ) : (
              <button
                onClick={() => handleNavigation('/login')}
                className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded transition text-sm lg:text-base"
              >
                Login
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span
              className={`w-6 h-0.5 bg-white transition-all ${
                isMenuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`w-6 h-0.5 bg-white transition-all ${
                isMenuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`w-6 h-0.5 bg-white transition-all ${
                isMenuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-700">
            <button
              onClick={() => handleNavigation('/products')}
              className="block w-full text-left py-2 px-4 hover:bg-gray-700 transition"
            >
              Products
            </button>
            {isLoggedIn && (
              <>
                <button
                  onClick={() => handleNavigation('/cart')}
                  className="block w-full text-left py-2 px-4 hover:bg-gray-700 transition"
                >
                  🛒 Cart {itemCount > 0 && `(${itemCount})`}
                </button>
              </>
            )}
            <div className="border-t border-gray-700 mt-2 pt-2">
              {isLoggedIn ? (
                <button
                  onClick={handleLogout}
                  className="w-full bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition"
                >
                  Logout
                </button>
              ) : (
                <button
                  onClick={() => handleNavigation('/login')}
                  className="w-full bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded transition"
                >
                  Login
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

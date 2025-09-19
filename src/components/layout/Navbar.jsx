import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Video, Headphones, BookOpen, Search, ChevronDown, LogOut, Settings } from 'lucide-react';
import UserAvatar from '../ui/UserAvatar';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAILibraryOpen, setIsAILibraryOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, userProfile, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
      setIsUserMenuOpen(false);
    } catch (error) {
      console.error('Failed to log out:', error);
    }
  };

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'AI Companion', href: '/ai-companion' },
  ];

  const aiLibraryItems = [
    { name: 'Video Generator', href: '/ai-tools/video-generator', icon: Video },
    { name: 'Audiobook Creator', href: '/ai-tools/audiobook-creator', icon: Headphones },
    { name: 'Book Analyzer', href: '/ai-tools/book-analyzer', icon: BookOpen },
    { name: 'Plagiarism Checker', href: '/ai-tools/plagiarism-checker', icon: Search },
  ];

  const isActive = (path) => location.pathname === path;
  const isAILibraryActive = () => location.pathname.startsWith('/ai-tools');

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleAILibrary = () => setIsAILibraryOpen(!isAILibraryOpen);

  return (
    <nav className="bg-gray-800 shadow-lg fixed w-full top-0 z-50 border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <div className="h-8 w-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <span className="ml-2 text-xl font-bold text-white">NeuroNet</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    isActive(item.href)
                      ? 'text-primary-400 bg-gray-700'
                      : 'text-gray-300 hover:text-primary-400 hover:bg-gray-700'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              
              {/* AI Library Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setIsAILibraryOpen(true)}
                onMouseLeave={() => setIsAILibraryOpen(false)}
              >
                <button
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center ${
                    isAILibraryActive()
                      ? 'text-primary-400 bg-gray-700'
                      : 'text-gray-300 hover:text-primary-400 hover:bg-gray-700'
                  }`}
                >
                  AI Library
                  <ChevronDown
                    className={`ml-1 h-4 w-4 transition-transform duration-200 ${isAILibraryOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                
                {/* Dropdown Menu */}
                {isAILibraryOpen && (
                  <div className="absolute top-full left-0 mt-0 w-56 bg-gray-800 rounded-md shadow-lg border border-gray-700 py-1 z-50">
                    {aiLibraryItems.map((item) => {
                      const IconComponent = item.icon;
                      return (
                        <Link
                          key={item.name}
                          to={item.href}
                          className="flex items-center px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-primary-400 transition-colors duration-200"
                          onClick={() => setIsAILibraryOpen(false)}
                        >
                          <IconComponent className="mr-3 text-primary-400" size={16} />
                          {item.name}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* User Authentication Section */}
          <div className="hidden md:flex items-center space-x-4">
            {currentUser ? (
              <div 
                className="relative"
                onMouseEnter={() => setIsUserMenuOpen(true)}
                onMouseLeave={() => setIsUserMenuOpen(false)}
              >
                <div 
                  className="flex items-center space-x-3 cursor-pointer hover:bg-gray-700 rounded-lg p-2 transition-colors duration-200"
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                >
                  <UserAvatar 
                    user={{...currentUser, ...userProfile}} 
                    size="md" 
                  />
                  <div className="text-left">
                    <p className="text-sm font-medium text-white">
                      {currentUser.displayName || userProfile?.displayName || 'User'}
                    </p>
                    <p className="text-xs text-gray-400">
                      {currentUser.email}
                    </p>
                  </div>
                  <ChevronDown 
                    className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${isUserMenuOpen ? 'rotate-180' : ''}`}
                  />
                </div>

                {/* User Dropdown Menu */}
                {isUserMenuOpen && (
                  <div className="absolute right-0 top-full mt-0 w-48 bg-gray-800 rounded-md shadow-lg border border-gray-700 py-1 z-50">
                    <Link
                      to="/profile"
                      onClick={() => setIsUserMenuOpen(false)}
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition-colors duration-200"
                    >
                      <Settings className="mr-3 text-gray-400" size={16} />
                      Profile Settings
                    </Link>
                    <hr className="my-1" />
                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full px-4 py-2 text-sm text-red-400 hover:bg-red-900/20 transition-colors duration-200"
                    >
                      <LogOut className="mr-3" size={16} />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-400 hover:text-gray-300 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500 p-2 rounded-md"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className={`${isMenuOpen ? 'hidden' : 'block'} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
              <svg
                className={`${isMenuOpen ? 'block' : 'hidden'} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div className={`md:hidden ${isMenuOpen ? 'block' : 'hidden'}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                isActive(item.href)
                  ? 'text-primary-600 bg-primary-50'
                  : 'text-gray-700 hover:text-primary-600 hover:bg-gray-50'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          
          {/* Mobile AI Library */}
          <div>
            <button
              onClick={toggleAILibrary}
              className={`w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 flex items-center justify-between ${
                isAILibraryActive()
                  ? 'text-primary-600 bg-primary-50'
                  : 'text-gray-700 hover:text-primary-600 hover:bg-gray-50'
              }`}
            >
              AI Library
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${isAILibraryOpen ? 'rotate-180' : ''}`}
              />
            </button>
            
            {/* Mobile Dropdown */}
            {isAILibraryOpen && (
              <div className="ml-4 mt-1 space-y-1">
                {aiLibraryItems.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className="flex items-center px-3 py-2 rounded-md text-sm text-gray-600 hover:text-primary-600 hover:bg-gray-50 transition-colors duration-200"
                      onClick={() => {
                        setIsMenuOpen(false);
                        setIsAILibraryOpen(false);
                      }}
                    >
                      <IconComponent className="mr-2 text-primary-600" size={16} />
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
          
          {/* Mobile Authentication */}
          {currentUser ? (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex items-center px-3 py-2">
                <UserAvatar 
                  user={{...currentUser, ...userProfile}} 
                  size="sm" 
                  className="mr-3"
                />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">
                    {currentUser.displayName || userProfile?.displayName || 'User'}
                  </p>
                  <p className="text-xs text-gray-500">
                    {currentUser.email}
                  </p>
                </div>
              </div>
              <Link
                to="/profile"
                onClick={() => setIsMenuOpen(false)}
                className="block w-full text-left px-3 py-2 text-sm text-gray-600 hover:text-primary-600 hover:bg-gray-50 transition-colors duration-200 border-b border-gray-100"
              >
                <Settings className="inline mr-2" size={16} />
                Profile Settings
              </Link>
              <button
                onClick={() => {
                  handleLogout();
                  setIsMenuOpen(false);
                }}
                className="block w-full text-center bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-md text-base font-medium mt-2 transition-colors duration-200"
              >
                <LogOut className="inline mr-2" size={16} />
                Sign Out
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="block w-full text-center bg-primary-600 hover:bg-primary-700 text-white px-3 py-2 rounded-md text-base font-medium mt-4 transition-colors duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

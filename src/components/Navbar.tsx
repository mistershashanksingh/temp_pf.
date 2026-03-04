import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Menu, 
  X, 
  Sun, 
  Moon, 
  Monitor, 
  Home, 
  User, 
  Code, 
  Briefcase, 
  FolderOpen, 
  Mail,
  Terminal,
  CircleUserRound
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme, isToggling } = useTheme();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'About', href: '/about', icon: User },
    { name: 'Skills', href: '/skills', icon: Code },
    { name: 'Experience', href: '/experience', icon: Briefcase },
    { name: 'Projects', href: '/projects', icon: FolderOpen },
    { name: 'Contact', href: '/contact', icon: Mail },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'navbar-glass-scrolled' 
          : 'navbar-glass'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link
                to="/"
                className="flex items-center space-x-2 sm:space-x-3 text-xl sm:text-2xl font-bold bg-gradient-to-r from-primary-600 via-quantum-600 to-neural-600 bg-clip-text text-transparent hover:scale-105 transition-all duration-300 group"
              >
                <div className="relative">
                  <CircleUserRound className="w-6 h-6 sm:w-8 sm:h-8 text-primary-600 group-hover:text-quantum-600 transition-colors duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-quantum-600 rounded-full blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                </div>
                <span className="hidden sm:block">Portfolio</span>
                <span className="block sm:hidden text-base">pf.</span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`group relative flex items-center space-x-2 px-4 xl:px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                      active
                        ? 'bg-primary-500/5 dark:bg-primary-900/10' 
                        : 'hover:bg-gray-100/50 dark:hover:bg-gray-800/50 hover:backdrop-blur-sm'
                    }`}
                  >
                    <Icon 
                      size={16} 
                      className={`transition-all duration-300 ${
                        active 
                          ? 'text-primary-600 dark:text-primary-400 active-icon' 
                          : 'text-gray-500 dark:text-gray-400 group-hover:text-primary-500 dark:group-hover:text-primary-400'
                      }`} 
                    />
                    
                    {/* Gradient Text for Active State (with Sharpness Helper) */}
                    <span className={`hidden xl:block transition-all duration-300 ${
                      active
                        ? 'text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-quantum-600 dark:from-primary-400 dark:to-quantum-400 font-extrabold text-sharp'
                        : 'text-gray-700 dark:text-gray-300 group-hover:text-primary-600 dark:group-hover:text-primary-400 font-medium'
                    }`}>
                      {item.name}
                    </span>

                    {/* Animated Underline Indicator */}
                    <span className={`absolute bottom-1 left-1/2 -translate-x-1/2 h-[3px] rounded-full transition-all duration-300 ease-out bg-gradient-to-r from-primary-500 to-quantum-500 ${
                      active 
                        ? 'w-1/2 opacity-100' 
                        : 'w-0 opacity-0 group-hover:w-1/4 group-hover:opacity-40'
                    }`}></span>
                  </Link>
                );
              })}
              
              {/* Theme Switcher */}
              <div className="ml-6">
                <button
                  onClick={toggleTheme}
                  className="group p-3 rounded-xl bg-gradient-to-r from-gray-100/80 to-gray-200/80 dark:from-gray-800/80 dark:to-gray-700/80 backdrop-blur-sm text-gray-700 dark:text-gray-300 hover:from-primary-100/80 hover:to-quantum-100/80 dark:hover:from-primary-900/30 dark:hover:to-quantum-900/30 hover:text-primary-600 dark:hover:text-primary-400 transition-all duration-300 hover:scale-110 hover:shadow-neon border border-gray-200/50 dark:border-gray-700/50"
                  title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                >
                  <div className={`transition-transform duration-700 ${isToggling ? 'rotate-180' : ''}`}>
                    {theme === 'light' ? (
                      <Sun size={18} />
                    ) : (
                      <Moon size={18} />
                    )}
                  </div>
                </button>
              </div>
            </div>

            {/* Mobile/Tablet Navigation Controls */}
            <div className="flex lg:hidden items-center space-x-4">
              {/* Theme Switcher Mobile */}
              <div>
                <button
                  onClick={toggleTheme}
                  className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-r from-gray-100/80 to-gray-200/80 dark:from-gray-800/80 dark:to-gray-700/80 backdrop-blur-sm text-gray-700 dark:text-gray-300 border border-gray-200/50 dark:border-gray-700/50 hover:scale-105 transition-all duration-300"
                  title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                >
                  <div className={`transition-transform duration-700 ${isToggling ? 'rotate-180' : ''}`}>
                    {theme === 'light' ? (
                      <Sun size={18} />
                    ) : (
                      <Moon size={18} />
                    )}
                  </div>
                </button>
              </div>
              
              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-r from-gray-100/80 to-gray-200/80 dark:from-gray-800/80 dark:to-gray-700/80 backdrop-blur-sm text-gray-700 dark:text-gray-300 hover:from-primary-100/80 hover:to-quantum-100/80 dark:hover:from-primary-900/30 dark:hover:to-quantum-900/30 transition-all duration-200 border border-gray-200/50 dark:border-gray-700/50 hover:scale-105"
              >
                <div className="relative w-5 h-5 flex items-center justify-center">
                  <span className={`absolute block w-5 h-0.5 bg-current transform transition-all duration-300 ${isOpen ? 'rotate-45' : '-translate-y-1.5'}`}></span>
                  <span className={`absolute block w-5 h-0.5 bg-current transform transition-all duration-300 ${isOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                  <span className={`absolute block w-5 h-0.5 bg-current transform transition-all duration-300 ${isOpen ? '-rotate-45' : 'translate-y-1.5'}`}></span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Fluid Mobile/Tablet Navigation Menu */}
      <div className={`lg:hidden mobile-menu-wrapper ${isOpen ? 'is-open' : ''}`}>
        {/* The blurry backdrop that slides down */}
        <div className="mobile-menu-backdrop"></div>
        
        {/* The links that fade in */}
        <div className="mobile-menu-content">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            
            return (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsOpen(false)}
                className={`relative flex items-center justify-center space-x-4 px-6 py-4 rounded-xl text-lg transition-all duration-300 overflow-hidden ${
                  active
                    ? 'glass-card-strong border-primary-500/30 scale-[1.02] shadow-neon'
                    : 'glass-card hover:bg-white/10 dark:hover:bg-white/5 font-medium'
                }`}
              >
                {/* Pulsing Background Glow for Active Mobile Item */}
                {active && (
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-quantum-500/10 animate-pulse"></div>
                )}

                <Icon 
                  size={22} 
                  className={`relative z-10 transition-all duration-300 ${
                    active ? 'text-primary-500 dark:text-primary-400 active-icon' : 'text-gray-500 dark:text-gray-400'
                  }`} 
                />
                
                {/* Sharp Font Trigger for Active Text */}
                <span className={`relative z-10 transition-all duration-300 ${
                  active
                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-quantum-600 dark:from-primary-400 dark:to-quantum-400 font-extrabold text-sharp'
                    : 'text-gray-700 dark:text-gray-300'
                }`}>
                  {item.name}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Spacer to prevent content from hiding behind fixed navbar */}
      <div className="h-16"></div>
    </>
  );
};

export default Navbar;
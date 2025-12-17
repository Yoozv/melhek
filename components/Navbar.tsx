import React, { useState } from 'react';
import { Menu, X, Anchor, Globe, User } from 'lucide-react';
import { PageView } from '../types';

interface NavbarProps {
  currentPage: PageView;
  setPage: (page: PageView) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, setPage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems: { label: string; value: PageView }[] = [
    { label: 'Home', value: 'home' },
    { label: 'Services', value: 'services' },
    { label: 'Resources', value: 'resources' },
    { label: 'Contact', value: 'contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm text-slate-800 border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div 
            className="flex items-center space-x-2 cursor-pointer" 
            onClick={() => setPage('home')}
          >
            <div className="bg-amber-500 p-2 rounded-lg">
              <Anchor className="h-6 w-6 text-navy-900" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-xl tracking-wider text-black">MELHEK</span>
              <span className="text-[0.65rem] text-black uppercase tracking-[0.2em]">Transit Service PLC</span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => setPage(item.value)}
                className={`text-sm font-medium transition-colors duration-200 ${
                  currentPage === item.value 
                    ? 'text-amber-600' 
                    : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                {item.label}
              </button>
            ))}
            
            <div className="h-6 w-px bg-slate-300 mx-4"></div>

            <button className="text-slate-600 hover:text-navy-900 flex items-center gap-1 text-sm">
              <Globe className="h-4 w-4" /> EN
            </button>

            <button 
              onClick={() => setPage('portal')}
              className="bg-navy-900 hover:bg-navy-800 text-white px-5 py-2 rounded-md font-bold text-sm transition-all shadow-lg hover:shadow-navy-900/20 flex items-center gap-2"
            >
              <User className="h-4 w-4" />
              Client Portal
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-navy-900 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => {
                  setPage(item.value);
                  setIsOpen(false);
                }}
                className={`block w-full text-left px-3 py-3 rounded-md text-base font-medium ${
                  currentPage === item.value
                    ? 'bg-amber-50 text-amber-600'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-navy-900'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                setPage('portal');
                setIsOpen(false);
              }}
              className="block w-full text-left px-3 py-3 mt-4 text-white bg-navy-900 font-bold rounded-md"
            >
              Client Portal Login
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
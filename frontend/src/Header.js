import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bell, Menu, X } from 'lucide-react';

const Header = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [dropdownRef]);

  return (
    <header className="bg-slate-800 border-b border-slate-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-end h-16">
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button className="p-2 rounded-full text-slate-300 hover:bg-slate-700 hover:text-slate-100 focus:outline-none">
              <Bell className="h-6 w-6" />
            </button>

            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="p-2 rounded-full text-slate-300 hover:bg-slate-700 hover:text-slate-100 focus:outline-none"
              >
                {isDropdownOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>

              {isDropdownOpen && (
                <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-slate-700 ring-1 ring-slate-600 focus:outline-none">
                  <div className="py-1">
                    <Link
                      to="#"
                      className="block px-4 py-2 text-sm text-slate-200 hover:bg-slate-600"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      Settings
                    </Link>
                    <div className="border-t border-slate-600 my-1"></div>
                    <Link
                      to="/login"
                      className="block w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-slate-600"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      Logout
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
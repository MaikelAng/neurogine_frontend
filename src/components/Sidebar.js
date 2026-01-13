import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  FiHome,
  FiBox,
  FiGrid,
  FiLogOut,
  FiUser
} from 'react-icons/fi';
import AuthService from '../services/AuthService';

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentUser = AuthService.getCurrentUser();

  const handleLogout = () => {
    AuthService.logout();
    navigate('/login');
  };

  const menuItems = [
    { path: '/dashboard', icon: <FiHome size={20} />, label: 'Dashboard' },
    { path: '/products', icon: <FiBox size={20} />, label: 'Products' },
    { path: '/categories', icon: <FiGrid size={20} />, label: 'Categories' },
  ];

  return (
    <div className="
      bg-blue-50
      border-r border-blue-200
      w-20 md:w-64
      min-h-screen flex flex-col
      shadow-md
      transition-all duration-300
    ">

      {/* Header */}
      <div className="p-4 md:p-6 border-b border-blue-200">
        <h2 className="hidden md:block text-xl font-bold text-blue-900">
          Inventory System
        </h2>

        <div className="mt-3 flex items-center justify-center md:justify-start text-blue-700">
          <FiUser />
          <span className="hidden md:inline ml-2 text-sm font-medium truncate">
            {currentUser?.username || 'Admin'}
          </span>
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1 p-2 md:p-4">
        <ul className="space-y-1">
          {menuItems.map(item => {
            const isActive = location.pathname === item.path;

            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`
                    flex items-center justify-center md:justify-start
                    px-3 md:px-4 py-3 rounded-lg
                    text-sm font-medium transition-all
                    ${
                      isActive
                        ? 'bg-blue-200 text-blue-900 shadow-sm'
                        : 'text-blue-700 hover:bg-blue-100 hover:text-blue-900'
                    }
                  `}
                >
                  {item.icon}
                  <span className="hidden md:inline ml-3">
                    {item.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout */}
      <div className="p-2 md:p-4 border-t border-blue-200">
        <button
          onClick={handleLogout}
          className="
            w-full flex items-center justify-center md:justify-start
            px-3 md:px-4 py-3 rounded-lg
            text-sm font-medium text-red-600
            hover:bg-red-100 hover:text-red-700
            transition
          "
        >
          <FiLogOut />
          <span className="hidden md:inline ml-2">
            Logout
          </span>
        </button>
      </div>
    </div>
  );
}

export default Sidebar;

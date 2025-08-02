import React from 'react';
import { User, ShoppingCart, Menu, X } from 'lucide-react';
import { useAuthContext } from '../../hooks/useAuth';

interface HeaderProps {
  onMenuToggle?: () => void;
  isMenuOpen?: boolean;
}

const Header: React.FC<HeaderProps> = ({ onMenuToggle, isMenuOpen }) => {
  const { authState, logout, exitImpersonation } = useAuthContext();
  const { user, isImpersonating, originalUser } = authState;

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      {isImpersonating && (
        <div className="bg-orange-500 text-white px-4 py-2 text-sm">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <span>
              You are impersonating {user?.firstName} {user?.lastName} ({user?.email})
            </span>
            <button
              onClick={exitImpersonation}
              className="text-white hover:text-orange-100 underline"
            >
              Exit Impersonation
            </button>
          </div>
        </div>
      )}
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-blue-600">Halleyx</h1>
            </div>
            
            {user?.role === 'customer' && (
              <nav className="hidden md:ml-6 md:flex md:space-x-8">
                <a href="#products" className="text-gray-500 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                  Products
                </a>
                <a href="#orders" className="text-gray-500 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                  Orders
                </a>
                <a href="#profile" className="text-gray-500 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                  Profile
                </a>
              </nav>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {user && (
              <>
                <div className="flex items-center space-x-2">
                  <User className="h-5 w-5 text-gray-400" />
                  <span className="text-sm font-medium text-gray-700">
                    {user.firstName} {user.lastName}
                  </span>
                </div>
                
                {user.role === 'customer' && (
                  <button className="p-2 text-gray-400 hover:text-gray-500">
                    <ShoppingCart className="h-6 w-6" />
                  </button>
                )}
                
                <button
                  onClick={logout}
                  className="text-sm font-medium text-gray-700 hover:text-gray-900"
                >
                  Logout
                </button>
              </>
            )}

            {onMenuToggle && (
              <button
                onClick={onMenuToggle}
                className="md:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
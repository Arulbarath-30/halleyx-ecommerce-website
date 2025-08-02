import React, { useState } from 'react';
import AuthProvider from './components/AuthProvider';
import { useAuthContext } from './hooks/useAuth';
import Header from './components/common/Header';
import LoginForm from './components/auth/LoginForm';
import RegisterForm from './components/auth/RegisterForm';

// Customer Components
import CustomerDashboard from './components/customer/CustomerDashboard';
import ProductCatalog from './components/customer/ProductCatalog';
import OrderHistory from './components/customer/OrderHistory';
import Profile from './components/customer/Profile';

// Admin Components
import AdminSidebar from './components/admin/AdminSidebar';
import Dashboard from './components/admin/Dashboard';
import ProductManagement from './components/admin/ProductManagement';
import CustomerManagement from './components/admin/CustomerManagement';
import OrderManagement from './components/admin/OrderManagement';
import BrandingSettings from './components/admin/BrandingSettings';

function AppContent() {
  const { authState } = useAuthContext();
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [customerTab, setCustomerTab] = useState('dashboard');
  const [adminTab, setAdminTab] = useState('dashboard');
  const [adminSidebarCollapsed, setAdminSidebarCollapsed] = useState(false);
  const [currentPortal, setCurrentPortal] = useState<'customer' | 'admin'>('customer');

  // Check if user is authenticated
  if (!authState.user) {
    return (
      <div>
        {currentPortal === 'customer' ? (
          <>
            {authMode === 'login' ? (
              <LoginForm
                userType="customer"
                onSuccess={() => {}}
                onSwitchToRegister={() => setAuthMode('register')}
              />
            ) : (
              <RegisterForm
                onSuccess={() => {}}
                onSwitchToLogin={() => setAuthMode('login')}
              />
            )}
            <div className="fixed bottom-4 right-4">
              <button
                onClick={() => setCurrentPortal('admin')}
                className="px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-900 transition-colors"
              >
                Admin Login
              </button>
            </div>
          </>
        ) : (
          <>
            <LoginForm
              userType="admin"
              onSuccess={() => {}}
            />
            <div className="fixed bottom-4 right-4">
              <button
                onClick={() => setCurrentPortal('customer')}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Customer Portal
              </button>
            </div>
          </>
        )}
      </div>
    );
  }

  // Customer Portal
  if (authState.user.role === 'customer' || authState.isImpersonating) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        
        {/* Navigation */}
        <nav className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex space-x-8">
              <button
                onClick={() => setCustomerTab('dashboard')}
                className={`py-4 px-2 border-b-2 font-medium text-sm ${
                  customerTab === 'dashboard'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setCustomerTab('products')}
                className={`py-4 px-2 border-b-2 font-medium text-sm ${
                  customerTab === 'products'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Products
              </button>
              <button
                onClick={() => setCustomerTab('orders')}
                className={`py-4 px-2 border-b-2 font-medium text-sm ${
                  customerTab === 'orders'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Orders
              </button>
              <button
                onClick={() => setCustomerTab('profile')}
                className={`py-4 px-2 border-b-2 font-medium text-sm ${
                  customerTab === 'profile'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Profile
              </button>
            </div>
          </div>
        </nav>

        {/* Customer Content */}
        <main>
          {customerTab === 'dashboard' && <CustomerDashboard />}
          {customerTab === 'products' && <ProductCatalog />}
          {customerTab === 'orders' && <OrderHistory />}
          {customerTab === 'profile' && <Profile />}
        </main>
      </div>
    );
  }

  // Admin Portal
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="flex">
        <AdminSidebar
          activeTab={adminTab}
          onTabChange={setAdminTab}
          isCollapsed={adminSidebarCollapsed}
          onToggleCollapse={() => setAdminSidebarCollapsed(!adminSidebarCollapsed)}
        />
        
        <main className="flex-1 p-8">
          {adminTab === 'dashboard' && <Dashboard />}
          {adminTab === 'products' && <ProductManagement />}
          {adminTab === 'customers' && <CustomerManagement />}
          {adminTab === 'orders' && <OrderManagement />}
          {adminTab === 'branding' && <BrandingSettings />}
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
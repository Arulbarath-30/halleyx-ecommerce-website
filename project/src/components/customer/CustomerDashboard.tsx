import React from 'react';
import { Package, ShoppingCart, User, Clock } from 'lucide-react';
import { mockBrandingSettings } from '../../data/mockData';

const CustomerDashboard: React.FC = () => {
  const branding = mockBrandingSettings;

  const quickStats = [
    {
      title: 'Orders Placed',
      value: '2',
      icon: ShoppingCart,
      color: 'bg-blue-500'
    },
    {
      title: 'Products Viewed',
      value: '15',
      icon: Package,
      color: 'bg-green-500'
    },
    {
      title: 'Pending Orders',
      value: '1',
      icon: Clock,
      color: 'bg-yellow-500'
    }
  ];

  return (
    <div 
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      style={{ fontFamily: branding.fontFamily }}
    >
      {/* Welcome Section */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          {branding.logo && (
            <img src={branding.logo} alt="Logo" className="h-10 w-auto" />
          )}
          <h1 className="text-3xl font-bold" style={{ color: branding.primaryColor }}>
            Welcome to Your Dashboard
          </h1>
        </div>
        
        {/* Custom Content */}
        {branding.customHtml && (
          <div 
            className="p-6 rounded-lg mb-6"
            style={{ 
              backgroundColor: branding.secondaryColor + '10',
              borderLeft: `4px solid ${branding.secondaryColor}`
            }}
            dangerouslySetInnerHTML={{ __html: branding.customHtml }}
          />
        )}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {quickStats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button 
            className="p-4 text-left rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
            style={{ borderColor: branding.primaryColor + '30' }}
          >
            <Package className="h-8 w-8 mb-2" style={{ color: branding.primaryColor }} />
            <h3 className="font-medium text-gray-900">Browse Products</h3>
            <p className="text-sm text-gray-500">Discover new items in our catalog</p>
          </button>
          
          <button 
            className="p-4 text-left rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
            style={{ borderColor: branding.primaryColor + '30' }}
          >
            <ShoppingCart className="h-8 w-8 mb-2" style={{ color: branding.primaryColor }} />
            <h3 className="font-medium text-gray-900">View Orders</h3>
            <p className="text-sm text-gray-500">Track your recent purchases</p>
          </button>
          
          <button 
            className="p-4 text-left rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
            style={{ borderColor: branding.primaryColor + '30' }}
          >
            <User className="h-8 w-8 mb-2" style={{ color: branding.primaryColor }} />
            <h3 className="font-medium text-gray-900">Update Profile</h3>
            <p className="text-sm text-gray-500">Manage your account settings</p>
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-4">
          <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
            <div 
              className="p-2 rounded-lg"
              style={{ backgroundColor: branding.primaryColor + '20' }}
            >
              <ShoppingCart className="h-5 w-5" style={{ color: branding.primaryColor }} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">Order placed successfully</p>
              <p className="text-sm text-gray-500">Order #order-2 for $949.98</p>
            </div>
            <span className="text-sm text-gray-500">2 days ago</span>
          </div>
          
          <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
            <div 
              className="p-2 rounded-lg"
              style={{ backgroundColor: branding.secondaryColor + '20' }}
            >
              <User className="h-5 w-5" style={{ color: branding.secondaryColor }} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">Profile updated</p>
              <p className="text-sm text-gray-500">Contact information changed</p>
            </div>
            <span className="text-sm text-gray-500">1 week ago</span>
          </div>
          
          <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
            <div 
              className="p-2 rounded-lg"
              style={{ backgroundColor: branding.primaryColor + '20' }}
            >
              <Package className="h-5 w-5" style={{ color: branding.primaryColor }} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">Product viewed</p>
              <p className="text-sm text-gray-500">Wireless Headphones</p>
            </div>
            <span className="text-sm text-gray-500">1 week ago</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;
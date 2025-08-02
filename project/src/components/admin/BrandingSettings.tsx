import React, { useState } from 'react';
import { Upload, Palette, Type, Code, Save } from 'lucide-react';
import { BrandingSettings } from '../../types';
import { mockBrandingSettings } from '../../data/mockData';

const BrandingSettingsComponent: React.FC = () => {
  const [settings, setSettings] = useState<BrandingSettings>(mockBrandingSettings);
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock save
    setMessage('Branding settings updated successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSettings(prev => ({ ...prev, logo: e.target?.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const fontOptions = [
    { value: 'Inter', label: 'Inter' },
    { value: 'Roboto', label: 'Roboto' },
    { value: 'Open Sans', label: 'Open Sans' },
    { value: 'Lato', label: 'Lato' },
    { value: 'Montserrat', label: 'Montserrat' },
    { value: 'Poppins', label: 'Poppins' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Customer Portal Branding</h1>
      </div>

      {message && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Logo Upload */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Upload className="h-5 w-5 text-gray-500" />
            <h2 className="text-lg font-medium text-gray-900">Logo</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <label htmlFor="logo" className="block text-sm font-medium text-gray-700 mb-2">
                Upload Logo
              </label>
              <input
                type="file"
                id="logo"
                accept="image/*"
                onChange={handleLogoUpload}
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
            </div>
            
            {settings.logo && (
              <div className="mt-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Preview:</p>
                <div className="w-32 h-16 border border-gray-300 rounded-md flex items-center justify-center bg-gray-50">
                  <img 
                    src={settings.logo} 
                    alt="Logo preview" 
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Color Settings */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Palette className="h-5 w-5 text-gray-500" />
            <h2 className="text-lg font-medium text-gray-900">Colors</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="primaryColor" className="block text-sm font-medium text-gray-700 mb-2">
                Primary Color
              </label>
              <div className="flex items-center space-x-3">
                <input
                  type="color"
                  id="primaryColor"
                  value={settings.primaryColor}
                  onChange={(e) => setSettings(prev => ({ ...prev, primaryColor: e.target.value }))}
                  className="h-10 w-20 border border-gray-300 rounded-md cursor-pointer"
                />
                <input
                  type="text"
                  value={settings.primaryColor}
                  onChange={(e) => setSettings(prev => ({ ...prev, primaryColor: e.target.value }))}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="#3B82F6"
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="secondaryColor" className="block text-sm font-medium text-gray-700 mb-2">
                Secondary Color
              </label>
              <div className="flex items-center space-x-3">
                <input
                  type="color"
                  id="secondaryColor"
                  value={settings.secondaryColor}
                  onChange={(e) => setSettings(prev => ({ ...prev, secondaryColor: e.target.value }))}
                  className="h-10 w-20 border border-gray-300 rounded-md cursor-pointer"
                />
                <input
                  type="text"
                  value={settings.secondaryColor}
                  onChange={(e) => setSettings(prev => ({ ...prev, secondaryColor: e.target.value }))}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="#10B981"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Font Settings */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Type className="h-5 w-5 text-gray-500" />
            <h2 className="text-lg font-medium text-gray-900">Typography</h2>
          </div>
          
          <div>
            <label htmlFor="fontFamily" className="block text-sm font-medium text-gray-700 mb-2">
              Font Family
            </label>
            <select
              id="fontFamily"
              value={settings.fontFamily}
              onChange={(e) => setSettings(prev => ({ ...prev, fontFamily: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {fontOptions.map(font => (
                <option key={font.value} value={font.value} style={{ fontFamily: font.value }}>
                  {font.label}
                </option>
              ))}
            </select>
            <div className="mt-2 p-3 border border-gray-200 rounded-md" style={{ fontFamily: settings.fontFamily }}>
              <p className="text-lg">Preview: The quick brown fox jumps over the lazy dog</p>
            </div>
          </div>
        </div>

        {/* Custom HTML */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Code className="h-5 w-5 text-gray-500" />
            <h2 className="text-lg font-medium text-gray-900">Custom Dashboard Content</h2>
          </div>
          
          <div>
            <label htmlFor="customHtml" className="block text-sm font-medium text-gray-700 mb-2">
              Custom HTML/Text Block
            </label>
            <textarea
              id="customHtml"
              rows={6}
              value={settings.customHtml}
              onChange={(e) => setSettings(prev => ({ ...prev, customHtml: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter custom HTML or text content for the customer dashboard..."
            />
            <p className="mt-1 text-sm text-gray-500">
              This content will be displayed on the customer dashboard homepage.
            </p>
          </div>
          
          {settings.customHtml && (
            <div className="mt-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Preview:</p>
              <div 
                className="p-4 border border-gray-200 rounded-md bg-gray-50"
                dangerouslySetInnerHTML={{ __html: settings.customHtml }}
              />
            </div>
          )}
        </div>

        {/* Preview Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Live Preview</h2>
          <div 
            className="border-2 border-dashed border-gray-300 rounded-lg p-6"
            style={{ 
              fontFamily: settings.fontFamily,
              color: settings.primaryColor 
            }}
          >
            <div className="flex items-center space-x-4 mb-4">
              {settings.logo && (
                <img src={settings.logo} alt="Logo" className="h-8 w-auto" />
              )}
              <h1 className="text-2xl font-bold">e commerce store</h1>
            </div>
            <div 
              className="p-4 rounded-md mb-4"
              style={{ backgroundColor: settings.secondaryColor + '20', borderColor: settings.secondaryColor }}
            >
              <div dangerouslySetInnerHTML={{ __html: settings.customHtml }} />
            </div>
            <button 
              className="px-4 py-2 rounded-md text-white"
              style={{ backgroundColor: settings.primaryColor }}
            >
              Sample Button
            </button>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            <Save className="h-4 w-4 mr-2" />
            Save Settings
          </button>
        </div>
      </form>
    </div>
  );
};

export default BrandingSettingsComponent;
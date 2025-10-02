import React, { useState, useEffect } from 'react';
// import { supabase } from '../supabaseClient';
import { User, Settings, LogOut, Mail, Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Dashboard() {
  const [profile, setProfile] = useState<{
    id?: string;
    email?: string;
    phone?: string;
    first_name?: string;
    last_name?: string;
    [key: string]: any;
  } | null>(null);
  const navigate = useNavigate();

  const navigateToLoginPage=()=>{
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gradient-to-br from-[#FF7900] to-[#07A3D1] rounded-lg mr-3 flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-sm opacity-90"></div>
              </div>
              <h1 className="text-xl font-semibold">
                <span className="bg-gradient-to-r from-[#FF7900] to-[#07A3D1] bg-clip-text text-transparent">
                  myndQ
                </span>
                <span className="text-gray-900">Profile</span>
              </h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-600">
                <Settings className="h-5 w-5" />
              </button>
              <button
                // onClick={handleSignOut}
                className="flex items-center px-3 py-2 text-sm text-gray-600 hover:text-gray-900"
                onClick={navigateToLoginPage}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-[#FF7900] to-[#07A3D1] rounded-full flex items-center justify-center mr-4">
              <User className="h-8 w-8 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">
                Welcome back, User!
              </h2>
              <p className="text-gray-600">
                Manage your professional profile and settings
              </p>
            </div>
          </div>

          {/* User Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">Account Information</h3>
              
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Email</p>
                  <p className="text-sm text-gray-600">{'Not provided'}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Phone</p>
                  <p className="text-sm text-gray-600">{'Not provided'}</p>
                </div>
              </div>
              
              {profile?.first_name && (
                <div className="flex items-center space-x-3">
                  <User className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Full Name</p>
                    <p className="text-sm text-gray-600">Test User</p>
                  </div>
                </div>
              )}
              
              <div className="flex items-center space-x-3">
                <User className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900">User ID</p>
                  <p className="text-sm text-gray-600 font-mono">1</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">Account Status</h3>
              
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                  <div>
                    <p className="text-sm font-medium text-green-800">Account Active</p>
                    <p className="text-xs text-green-600">
                      Last sign in: {new Date(new Date().toISOString()).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                  <div>
                    <p className="text-sm font-medium text-blue-800">Email Verified</p>
                    <p className="text-xs text-blue-600">
                      {new Date(new Date().toISOString()).toLocaleDateString() ? 
                        `Verified on ${new Date(new Date().toISOString()).toLocaleDateString()}` : 
                        'Pending verification'
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Actions */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Profile Actions</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <button className="p-4 border border-gray-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-colors text-left">
                <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center mb-3">
                  <User className="h-4 w-4 text-orange-600" />
                </div>
                <h4 className="font-medium text-gray-900">Edit Profile</h4>
                <p className="text-sm text-gray-600">Update your personal information</p>
              </button>
              
              <button className="p-4 border border-gray-200 rounded-lg hover:border-cyan-300 hover:bg-cyan-50 transition-colors text-left">
                <div className="w-8 h-8 bg-cyan-100 rounded-lg flex items-center justify-center mb-3">
                  <Settings className="h-4 w-4 text-cyan-600" />
                </div>
                <h4 className="font-medium text-gray-900">Account Settings</h4>
                <p className="text-sm text-gray-600">Manage your account preferences</p>
              </button>
              
              <button className="p-4 border border-gray-200 rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-colors text-left">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center mb-3" onClick={navigateToLoginPage}>
                  <LogOut className="h-4 w-4 text-gray-600" />
                </div>
                <h4 className="font-medium text-gray-900">Sign Out</h4>
                <p className="text-sm text-gray-600">Sign out of your account</p>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

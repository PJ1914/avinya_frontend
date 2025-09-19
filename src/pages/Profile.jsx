import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { User, Mail, Calendar, Shield, Edit2, Save, X } from 'lucide-react';
import UserAvatar from '../components/ui/UserAvatar';

const Profile = () => {
  const { currentUser, userProfile, updateUserProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    displayName: userProfile?.displayName || '',
    gender: userProfile?.gender || ''
  });
  const [loading, setLoading] = useState(false);

  const handleEdit = () => {
    setFormData({
      displayName: userProfile?.displayName || '',
      gender: userProfile?.gender || ''
    });
    setIsEditing(true);
  };

  const handleCancel = () => {
    setFormData({
      displayName: userProfile?.displayName || '',
      gender: userProfile?.gender || ''
    });
    setIsEditing(false);
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      await updateUserProfile(formData);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  if (!currentUser || !userProfile) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white">Loading profile...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 pt-20 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-800 rounded-lg shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-8">
            <div className="flex items-center space-x-6">
              <UserAvatar 
                user={userProfile} 
                size="lg"
                className="ring-4 ring-white/20"
              />
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-white">
                  {userProfile.displayName || 'User Profile'}
                </h1>
                <p className="text-blue-100 mt-1">
                  Manage your NeuroNet account settings
                </p>
              </div>
              {!isEditing && (
                <button
                  onClick={handleEdit}
                  className="flex items-center space-x-2 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  <Edit2 size={16} />
                  <span>Edit Profile</span>
                </button>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Basic Information */}
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-white mb-4">
                  Basic Information
                </h2>

                {/* Display Name */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-300">
                    Display Name
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="displayName"
                      value={formData.displayName}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter your display name"
                    />
                  ) : (
                    <div className="flex items-center space-x-3 p-3 bg-gray-700 rounded-lg">
                      <User size={20} className="text-gray-400" />
                      <span className="text-white">
                        {userProfile.displayName || 'Not set'}
                      </span>
                    </div>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-300">
                    Email Address
                  </label>
                  <div className="flex items-center space-x-3 p-3 bg-gray-700 rounded-lg">
                    <Mail size={20} className="text-gray-400" />
                    <span className="text-white">{userProfile.email}</span>
                  </div>
                </div>

                {/* Gender */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-300">
                    Gender (for avatar selection)
                  </label>
                  {isEditing ? (
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  ) : (
                    <div className="flex items-center space-x-3 p-3 bg-gray-700 rounded-lg">
                      <User size={20} className="text-gray-400" />
                      <span className="text-white">
                        {userProfile.gender ? 
                          userProfile.gender.charAt(0).toUpperCase() + userProfile.gender.slice(1) : 
                          'Not specified'
                        }
                      </span>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                {isEditing && (
                  <div className="flex space-x-4 pt-4">
                    <button
                      onClick={handleSave}
                      disabled={loading}
                      className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white px-6 py-2 rounded-lg transition-colors"
                    >
                      <Save size={16} />
                      <span>{loading ? 'Saving...' : 'Save Changes'}</span>
                    </button>
                    <button
                      onClick={handleCancel}
                      disabled={loading}
                      className="flex items-center space-x-2 bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg transition-colors"
                    >
                      <X size={16} />
                      <span>Cancel</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Account Information */}
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-white mb-4">
                  Account Information
                </h2>

                {/* Provider */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-300">
                    Sign-in Provider
                  </label>
                  <div className="flex items-center space-x-3 p-3 bg-gray-700 rounded-lg">
                    <Shield size={20} className="text-gray-400" />
                    <span className="text-white capitalize">
                      {userProfile.provider === 'google.com' ? 'Google' :
                       userProfile.provider === 'github.com' ? 'GitHub' :
                       userProfile.provider === 'password' ? 'Email/Password' :
                       userProfile.provider}
                    </span>
                  </div>
                </div>

                {/* Created At */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-300">
                    Account Created
                  </label>
                  <div className="flex items-center space-x-3 p-3 bg-gray-700 rounded-lg">
                    <Calendar size={20} className="text-gray-400" />
                    <span className="text-white">
                      {new Date(userProfile.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                {/* Last Login */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-300">
                    Last Login
                  </label>
                  <div className="flex items-center space-x-3 p-3 bg-gray-700 rounded-lg">
                    <Calendar size={20} className="text-gray-400" />
                    <span className="text-white">
                      {new Date(userProfile.lastLogin).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                {/* Avatar Preview */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-300">
                    Current Avatar
                  </label>
                  <div className="flex items-center space-x-3 p-3 bg-gray-700 rounded-lg">
                    <UserAvatar user={userProfile} size="sm" />
                    <span className="text-white">
                      {userProfile.photoURL ? 'Profile picture' : 
                       userProfile.gender ? `${userProfile.gender.charAt(0).toUpperCase() + userProfile.gender.slice(1)} avatar` :
                       'Default avatar'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

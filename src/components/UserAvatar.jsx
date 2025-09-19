import React from 'react';
import { User } from 'lucide-react';

const UserAvatar = ({ user, size = 'md', showName = false, className = '' }) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  };

  const textSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-lg',
    xl: 'text-2xl'
  };

  // Get user's profile data
  const userProfile = user ? JSON.parse(localStorage.getItem(`userProfile_${user.uid}`) || '{}') : {};
  const gender = userProfile.gender;

  // Male avatar colors (blue theme)
  const maleAvatarStyle = {
    background: 'linear-gradient(135deg, #3B82F6 0%, #1E40AF 100%)',
    color: 'white'
  };

  // Female avatar colors (pink/purple theme)
  const femaleAvatarStyle = {
    background: 'linear-gradient(135deg, #EC4899 0%, #BE185D 100%)',
    color: 'white'
  };

  // Default style for users without gender set
  const defaultAvatarStyle = {
    background: 'linear-gradient(135deg, #6B7280 0%, #374151 100%)',
    color: 'white'
  };

  // Determine avatar style based on gender
  const avatarStyle = gender === 'male' ? maleAvatarStyle : 
                     gender === 'female' ? femaleAvatarStyle : 
                     defaultAvatarStyle;

  // Get user's photo or initials
  const photoURL = user?.photoURL;
  const displayName = user?.displayName || userProfile.name || '';
  const email = user?.email || '';
  
  // Get initials from display name or email
  const getInitials = () => {
    if (displayName) {
      return displayName.split(' ').map(name => name[0]).join('').toUpperCase().slice(0, 2);
    } else if (email) {
      return email[0].toUpperCase();
    }
    return 'U';
  };

  return (
    <div className={`flex items-center ${className}`}>
      <div 
        className={`${sizeClasses[size]} rounded-full flex items-center justify-center overflow-hidden border-2 border-white shadow-lg`}
        style={photoURL ? {} : avatarStyle}
      >
        {photoURL ? (
          <img 
            src={photoURL} 
            alt={displayName || 'User Avatar'} 
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
        ) : null}
        
        {/* Fallback content when no photo or photo fails to load */}
        <div 
          className={`w-full h-full flex items-center justify-center ${textSizeClasses[size]} font-semibold`}
          style={photoURL ? { display: 'none' } : {}}
        >
          {displayName || email ? getInitials() : <User size={size === 'sm' ? 14 : size === 'md' ? 16 : size === 'lg' ? 24 : 32} />}
        </div>
      </div>
      
      {showName && (displayName || email) && (
        <div className="ml-3">
          <p className="text-sm font-medium text-gray-900">{displayName || email}</p>
          {displayName && email && (
            <p className="text-xs text-gray-500">{email}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default UserAvatar;

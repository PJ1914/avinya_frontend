import React from 'react';
import { User } from 'lucide-react';

const UserAvatar = ({ 
  user, 
  size = 'md', 
  className = '', 
  onClick = null,
  showOnlineStatus = false 
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
    xl: 'w-20 h-20'
  };

  const iconSizes = {
    sm: 16,
    md: 20,
    lg: 32,
    xl: 40
  };

  // Generate avatar based on gender and name
  const generateAvatar = () => {
    const name = user?.displayName || user?.email || 'User';
    const gender = user?.gender || 'unknown';
    
    // If user has a photo URL, use it
    if (user?.photoURL) {
      return (
        <img
          src={user.photoURL}
          alt={name}
          className={`${sizeClasses[size]} rounded-full object-cover border-2 border-gray-200 ${className}`}
          onClick={onClick}
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'flex';
          }}
        />
      );
    }

    // Generate initials
    const initials = name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    // Color scheme based on gender
    const getAvatarStyle = () => {
      switch (gender) {
        case 'male':
          return {
            backgroundColor: '#3B82F6', // Blue
            color: '#FFFFFF'
          };
        case 'female':
          return {
            backgroundColor: '#EC4899', // Pink
            color: '#FFFFFF'
          };
        default:
          return {
            backgroundColor: '#6366F1', // Indigo
            color: '#FFFFFF'
          };
      }
    };

    const avatarStyle = getAvatarStyle();

    return (
      <div
        className={`${sizeClasses[size]} rounded-full flex items-center justify-center font-semibold border-2 border-gray-200 cursor-pointer hover:opacity-80 transition-opacity ${className}`}
        style={avatarStyle}
        onClick={onClick}
        title={name}
      >
        {initials || <User size={iconSizes[size]} />}
      </div>
    );
  };

  return (
    <div className="relative">
      {generateAvatar()}
      
      {/* Fallback avatar if image fails to load */}
      {user?.photoURL && (
        <div
          className={`${sizeClasses[size]} rounded-full flex items-center justify-center font-semibold border-2 border-gray-200 cursor-pointer hover:opacity-80 transition-opacity ${className}`}
          style={{
            backgroundColor: user?.gender === 'male' ? '#3B82F6' : user?.gender === 'female' ? '#EC4899' : '#6366F1',
            color: '#FFFFFF',
            display: 'none'
          }}
          onClick={onClick}
        >
          {user?.displayName?.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2) || 
           <User size={iconSizes[size]} />}
        </div>
      )}
      
      {/* Online status indicator */}
      {showOnlineStatus && (
        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></div>
      )}
    </div>
  );
};

export default UserAvatar;

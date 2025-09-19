import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  updateProfile,
  signInWithPopup,
  GoogleAuthProvider,
  GithubAuthProvider,
  linkWithCredential,
  EmailAuthProvider
} from 'firebase/auth';
import { auth } from '../config/firebase';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Local storage keys
  const USER_PROFILE_KEY = 'neuronet_user_profile';

  // Save user profile to localStorage
  const saveUserProfile = (profile) => {
    localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(profile));
    setUserProfile(profile);
  };

  // Load user profile from localStorage
  const loadUserProfile = (user) => {
    const savedProfile = localStorage.getItem(USER_PROFILE_KEY);
    if (savedProfile) {
      const profile = JSON.parse(savedProfile);
      if (profile.uid === user.uid) {
        setUserProfile(profile);
        return profile;
      }
    }
    
    // Create default profile if none exists
    const defaultProfile = {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName || '',
      photoURL: user.photoURL || null,
      gender: null,
      provider: user.providerData[0]?.providerId || 'email',
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString()
    };
    
    saveUserProfile(defaultProfile);
    return defaultProfile;
  };

  // Update user profile
  const updateUserProfile = async (updates) => {
    if (!currentUser) return;
    
    try {
      // Update Firebase profile if needed
      if (updates.displayName !== undefined) {
        await updateProfile(currentUser, { displayName: updates.displayName });
      }
      
      // Update local profile
      const updatedProfile = { ...userProfile, ...updates };
      saveUserProfile(updatedProfile);
      
      return updatedProfile;
    } catch (error) {
      console.error('Error updating profile:', error);
      throw error;
    }
  };

  // Create or update user profile locally
  const createUserProfile = async (user, additionalData = {}) => {
    if (!user) return;
    
    const savedProfile = localStorage.getItem(USER_PROFILE_KEY);
    let profile;
    
    if (savedProfile) {
      const existingProfile = JSON.parse(savedProfile);
      if (existingProfile.uid === user.uid) {
        // Update existing profile
        profile = {
          ...existingProfile,
          lastLogin: new Date().toISOString(),
          photoURL: user.photoURL || existingProfile.photoURL,
          displayName: user.displayName || existingProfile.displayName,
          provider: user.providerData[0]?.providerId || existingProfile.provider,
          ...additionalData
        };
      } else {
        // Different user, create new profile
        profile = {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName || '',
          photoURL: user.photoURL || null,
          gender: null,
          provider: user.providerData[0]?.providerId || 'email',
          createdAt: new Date().toISOString(),
          lastLogin: new Date().toISOString(),
          ...additionalData
        };
      }
    } else {
      // No existing profile, create new one
      profile = {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName || '',
        photoURL: user.photoURL || null,
        gender: null,
        provider: user.providerData[0]?.providerId || 'email',
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
        ...additionalData
      };
    }
    
    saveUserProfile(profile);
  };

  // Sign up with email and password
  const signup = async (email, password, name, additionalData = {}) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, { displayName: name });
    await createUserProfile(userCredential.user, { ...additionalData, displayName: name });
    return userCredential;
  };

  // Sign in with email and password
  const login = async (email, password) => {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    await createUserProfile(userCredential.user);
    return userCredential;
  };

  // Sign out
  const logout = () => {
    localStorage.removeItem(USER_PROFILE_KEY);
    setUserProfile(null);
    return signOut(auth);
  };

  // Sign in with Google
  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    const userCredential = await signInWithPopup(auth, provider);
    await createUserProfile(userCredential.user);
    return userCredential;
  };

  // Sign in with GitHub
  const signInWithGithub = async () => {
    const provider = new GithubAuthProvider();
    const userCredential = await signInWithPopup(auth, provider);
    await createUserProfile(userCredential.user);
    return userCredential;
  };

  // Link account with email/password
  const linkWithEmailPassword = async (email, password) => {
    if (!currentUser) throw new Error('No user signed in');
    
    const credential = EmailAuthProvider.credential(email, password);
    const linkedUser = await linkWithCredential(currentUser, credential);
    await createUserProfile(linkedUser.user);
    return linkedUser;
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setCurrentUser(user);
        await createUserProfile(user);
      } else {
        setCurrentUser(null);
        setUserProfile(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    userProfile,
    signup,
    login,
    logout,
    signInWithGoogle,
    signInWithGithub,
    linkWithEmailPassword,
    updateUserProfile,
    createUserProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {loading ? <LoadingSpinner message="Initializing NeuroNet..." /> : children}
    </AuthContext.Provider>
  );
};

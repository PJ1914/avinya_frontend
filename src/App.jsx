import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Activity from './pages/Activity';
import Login from './pages/Login';
import Profile from './pages/Profile';
import AICompanion from './pages/AICompanion';
import VideoGenerator from './pages/ai-tools/VideoGenerator';
import AudiobookCreator from './pages/ai-tools/AudiobookCreator';
import BookAnalyzer from './pages/ai-tools/BookAnalyzer';
import PlagiarismChecker from './pages/ai-tools/PlagiarismChecker';
import './App.css';

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <AuthProvider>
          <div className="min-h-screen bg-gray-900 text-white">
            <Navbar />
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } />
              <Route path="/activity" element={
                <ProtectedRoute>
                  <Activity />
                </ProtectedRoute>
              } />
              <Route path="/profile" element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } />
              <Route path="/ai-companion" element={
                <ProtectedRoute>
                  <AICompanion />
                </ProtectedRoute>
              } />
              <Route path="/ai-tools/video-generator" element={
                <ProtectedRoute>
                  <VideoGenerator />
                </ProtectedRoute>
              } />
              <Route path="/ai-tools/audiobook-creator" element={
                <ProtectedRoute>
                  <AudiobookCreator />
                </ProtectedRoute>
              } />
              <Route path="/ai-tools/book-analyzer" element={
                <ProtectedRoute>
                  <BookAnalyzer />
                </ProtectedRoute>
              } />
              <Route path="/ai-tools/plagiarism-checker" element={
                <ProtectedRoute>
                  <PlagiarismChecker />
                </ProtectedRoute>
              } />
            </Routes>
            <Footer />
          </div>
        </AuthProvider>
      </Router>
    </ErrorBoundary>
  );
}

export default App;

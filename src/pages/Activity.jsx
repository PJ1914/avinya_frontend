import React, { useState } from 'react';
import { Video, Headphones, BookOpen, Search, Calendar, Clock, Filter, Download, Eye, Star, TrendingUp } from 'lucide-react';

const Activity = () => {
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  const allActivities = [
    { 
      id: 1, 
      type: 'Video Generated', 
      title: 'History of AI in Education', 
      time: '2 hours ago', 
      date: '2025-09-18',
      tool: 'video-generator', 
      status: 'completed',
      points: 150,
      details: {
        duration: '3:45',
        style: 'Educational',
        quality: 'HD'
      }
    },
    { 
      id: 2, 
      type: 'Audiobook Created', 
      title: 'Chapter 1: Introduction to ML', 
      time: '1 day ago', 
      date: '2025-09-17',
      tool: 'audiobook-creator', 
      status: 'completed',
      points: 120,
      details: {
        duration: '12:30',
        voice: 'Professional Female',
        format: 'MP3'
      }
    },
    { 
      id: 3, 
      type: 'Book Analyzed', 
      title: 'Advanced Mathematics Textbook', 
      time: '2 days ago', 
      date: '2025-09-16',
      tool: 'book-analyzer', 
      status: 'completed',
      points: 100,
      details: {
        wordCount: 45678,
        readingLevel: 'Grade 12',
        sentiment: 'Neutral'
      }
    },
    { 
      id: 4, 
      type: 'Plagiarism Check', 
      title: 'Research Paper Draft', 
      time: '3 days ago', 
      date: '2025-09-15',
      tool: 'plagiarism-checker', 
      status: 'completed',
      points: 80,
      details: {
        similarity: '12%',
        sources: 3,
        wordCount: 2500
      }
    },
    { 
      id: 5, 
      type: 'Video Generated', 
      title: 'Python Programming Basics', 
      time: '5 days ago', 
      date: '2025-09-13',
      tool: 'video-generator', 
      status: 'completed',
      points: 150,
      details: {
        duration: '5:20',
        style: 'Animated',
        quality: 'HD'
      }
    },
    { 
      id: 6, 
      type: 'Book Analyzed', 
      title: 'Scientific Writing Guide', 
      time: '1 week ago', 
      date: '2025-09-11',
      tool: 'book-analyzer', 
      status: 'completed',
      points: 100,
      details: {
        wordCount: 28945,
        readingLevel: 'Grade 10',
        sentiment: 'Positive'
      }
    },
    { 
      id: 7, 
      type: 'Audiobook Created', 
      title: 'Shakespeare Sonnets Collection', 
      time: '1 week ago', 
      date: '2025-09-10',
      tool: 'audiobook-creator', 
      status: 'completed',
      points: 180,
      details: {
        duration: '45:15',
        voice: 'Dramatic Male',
        format: 'WAV'
      }
    },
    { 
      id: 8, 
      type: 'Plagiarism Check', 
      title: 'Literature Review Essay', 
      time: '1 week ago', 
      date: '2025-09-09',
      tool: 'plagiarism-checker', 
      status: 'completed',
      points: 80,
      details: {
        similarity: '8%',
        sources: 2,
        wordCount: 3200
      }
    }
  ];

  const getActivityIcon = (tool) => {
    switch(tool) {
      case 'video-generator': return Video;
      case 'audiobook-creator': return Headphones;
      case 'book-analyzer': return BookOpen;
      case 'plagiarism-checker': return Search;
      default: return Star;
    }
  };

  const getActivityColor = (tool) => {
    switch(tool) {
      case 'video-generator': return 'bg-blue-500';
      case 'audiobook-creator': return 'bg-green-500';
      case 'book-analyzer': return 'bg-purple-500';
      case 'plagiarism-checker': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const filteredActivities = allActivities.filter(activity => {
    if (filterType === 'all') return true;
    return activity.tool === filterType;
  });

  const sortedActivities = [...filteredActivities].sort((a, b) => {
    if (sortBy === 'recent') {
      return new Date(b.date) - new Date(a.date);
    } else if (sortBy === 'points') {
      return b.points - a.points;
    }
    return 0;
  });

  const totalPoints = allActivities.reduce((sum, activity) => sum + activity.points, 0);
  const totalActivities = allActivities.length;
  const thisWeekActivities = allActivities.filter(activity => {
    const activityDate = new Date(activity.date);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return activityDate >= weekAgo;
  }).length;

  return (
    <div className="min-h-screen bg-gray-50 pt-20 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Activity History</h1>
          <p className="mt-2 text-gray-600">Track your AI tool usage and achievements</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="text-blue-600 mr-4">
                <TrendingUp size={32} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Total Activities</p>
                <p className="text-2xl font-bold text-gray-900">{totalActivities}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="text-purple-600 mr-4">
                <Star size={32} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Total Points</p>
                <p className="text-2xl font-bold text-gray-900">{totalPoints.toLocaleString()}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="text-green-600 mr-4">
                <Calendar size={32} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">This Week</p>
                <p className="text-2xl font-bold text-gray-900">{thisWeekActivities}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-lg font-medium text-gray-900">Filter Activities</h2>
              <div className="mt-4 sm:mt-0 flex space-x-4">
                <div className="flex items-center space-x-2">
                  <Filter size={16} className="text-gray-500" />
                  <select 
                    value={filterType} 
                    onChange={(e) => setFilterType(e.target.value)}
                    className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="all">All Tools</option>
                    <option value="video-generator">Video Generator</option>
                    <option value="audiobook-creator">Audiobook Creator</option>
                    <option value="book-analyzer">Book Analyzer</option>
                    <option value="plagiarism-checker">Plagiarism Checker</option>
                  </select>
                </div>
                <select 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="recent">Most Recent</option>
                  <option value="points">Highest Points</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Activity List */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">
              Activities ({sortedActivities.length})
            </h2>
          </div>
          <div className="divide-y divide-gray-200">
            {sortedActivities.map((activity) => {
              const IconComponent = getActivityIcon(activity.tool);
              const colorClass = getActivityColor(activity.tool);
              
              return (
                <div key={activity.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 ${colorClass} rounded-lg flex items-center justify-center text-white flex-shrink-0`}>
                        <IconComponent size={20} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="text-lg font-medium text-gray-900">{activity.title}</h3>
                          <div className="flex items-center space-x-2">
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                              +{activity.points} pts
                            </span>
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              {activity.status}
                            </span>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{activity.type}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <div className="flex items-center">
                            <Clock size={12} className="mr-1" />
                            {activity.time}
                          </div>
                          <div className="flex items-center">
                            <Calendar size={12} className="mr-1" />
                            {activity.date}
                          </div>
                        </div>
                        {/* Activity Details */}
                        <div className="mt-3 grid grid-cols-3 gap-4 text-xs">
                          {Object.entries(activity.details).map(([key, value]) => (
                            <div key={key}>
                              <span className="font-medium text-gray-700">{key.charAt(0).toUpperCase() + key.slice(1)}:</span>
                              <span className="ml-1 text-gray-600">{value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 ml-4">
                      <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                        <Download size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Load More */}
        <div className="mt-6 text-center">
          <button className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-md font-medium transition-colors">
            Load More Activities
          </button>
        </div>
      </div>
    </div>
  );
};

export default Activity;

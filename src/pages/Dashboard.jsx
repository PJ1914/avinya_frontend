import React from 'react';
import { Link } from 'react-router-dom';
import { Video, Headphones, BookOpen, Search, Zap, Palette, Smartphone, TrendingUp, Activity, BarChart3, Lightbulb, Gift, Trophy, Star, Target, Award, Flame, Calendar, Clock, User } from 'lucide-react';

const Dashboard = () => {
  const recentActivity = [
    { id: 1, type: 'Video Generated', title: 'History of AI in Education', time: '2 hours ago', tool: 'video-generator', status: 'completed' },
    { id: 2, type: 'Audiobook Created', title: 'Chapter 1: Introduction to ML', time: '1 day ago', tool: 'audiobook-creator', status: 'completed' },
    { id: 3, type: 'Book Analyzed', title: 'Advanced Mathematics Textbook', time: '2 days ago', tool: 'book-analyzer', status: 'completed' },
    { id: 4, type: 'Plagiarism Check', title: 'Research Paper Draft', time: '3 days ago', tool: 'plagiarism-checker', status: 'completed' },
    { id: 5, type: 'Video Generated', title: 'Python Programming Basics', time: '5 days ago', tool: 'video-generator', status: 'completed' },
    { id: 6, type: 'Book Analyzed', title: 'Scientific Writing Guide', time: '1 week ago', tool: 'book-analyzer', status: 'completed' }
  ];

  const gamificationData = {
    level: 12,
    xp: 2450,
    xpToNext: 3000,
    streak: 7,
    totalPoints: 15680,
    badges: [
      { name: 'Content Creator', icon: Video, earned: true, description: 'Generated 10+ videos' },
      { name: 'Book Worm', icon: BookOpen, earned: true, description: 'Analyzed 20+ books' },
      { name: 'Audio Master', icon: Headphones, earned: false, description: 'Create 15 audiobooks' },
      { name: 'Plagiarism Hunter', icon: Search, earned: true, description: 'Completed 30+ checks' }
    ],
    weeklyProgress: [
      { day: 'Mon', points: 120 },
      { day: 'Tue', points: 85 },
      { day: 'Wed', points: 200 },
      { day: 'Thu', points: 150 },
      { day: 'Fri', points: 180 },
      { day: 'Sat', points: 90 },
      { day: 'Sun', points: 110 }
    ]
  };

  const quickStats = [
    { label: 'Videos Generated', value: 12, icon: Video },
    { label: 'Audiobooks Created', value: 8, icon: Headphones },
    { label: 'Books Analyzed', value: 24, icon: BookOpen },
    { label: 'Plagiarism Checks', value: 35, icon: Search }
  ];

  const aiTools = [
    { 
      name: 'Video Generator', 
      description: 'Create educational videos from text',
      href: '/ai-tools/video-generator',
      icon: Video,
      color: 'bg-blue-500'
    },
    { 
      name: 'Audiobook Creator', 
      description: 'Convert text to natural speech',
      href: '/ai-tools/audiobook-creator',
      icon: Headphones,
      color: 'bg-green-500'
    },
    { 
      name: 'Book Analyzer', 
      description: 'Analyze text complexity and themes',
      href: '/ai-tools/book-analyzer',
      icon: BookOpen,
      color: 'bg-purple-500'
    },
    { 
      name: 'Plagiarism Checker', 
      description: 'Ensure content originality',
      href: '/ai-tools/plagiarism-checker',
      icon: Search,
      color: 'bg-red-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 pt-20 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Gamification */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Dashboard</h1>
              <p className="mt-2 text-gray-400">Welcome back! Here's your AI learning activity overview.</p>
            </div>
            <div className="mt-4 lg:mt-0 flex items-center space-x-4">
              <div className="bg-gray-800 rounded-lg px-4 py-2 shadow-sm border border-gray-700">
                <div className="flex items-center space-x-2">
                  <Trophy className="text-yellow-400" size={20} />
                  <span className="text-sm font-medium text-gray-300">Level {gamificationData.level}</span>
                </div>
              </div>
              <div className="bg-gray-800 rounded-lg px-4 py-2 shadow-sm border border-gray-700">
                <div className="flex items-center space-x-2">
                  <Flame className="text-orange-400" size={20} />
                  <span className="text-sm font-medium text-gray-300">{gamificationData.streak} day streak</span>
                </div>
              </div>
              <div className="bg-gray-800 rounded-lg px-4 py-2 shadow-sm border border-gray-700">
                <div className="flex items-center space-x-2">
                  <Star className="text-purple-500" size={20} />
                  <span className="text-sm font-medium text-gray-700">{gamificationData.totalPoints.toLocaleString()} pts</span>
                </div>
              </div>
            </div>
          </div>

          {/* XP Progress Bar */}
          <div className="mt-6 bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Progress to Level {gamificationData.level + 1}</span>
              <span className="text-sm text-gray-500">{gamificationData.xp}/{gamificationData.xpToNext} XP</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${(gamificationData.xp / gamificationData.xpToNext) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {quickStats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="text-primary-600 mr-4">
                    <IconComponent size={32} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* AI Tools Quick Access */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">AI Tools</h2>
                <p className="text-sm text-gray-600">Quick access to your favorite AI educational tools</p>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {aiTools.map((tool, index) => {
                    const IconComponent = tool.icon;
                    return (
                      <Link
                        key={index}
                        to={tool.href}
                        className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:shadow-md transition-all duration-200"
                      >
                        <div className={`w-12 h-12 ${tool.color} rounded-lg flex items-center justify-center text-white mr-4`}>
                          <IconComponent size={20} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{tool.name}</h3>
                          <p className="text-sm text-gray-600">{tool.description}</p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Badges & Achievements */}
            <div className="bg-white rounded-lg shadow mt-6">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Badges & Achievements</h2>
                <p className="text-sm text-gray-600">Track your learning milestones</p>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {gamificationData.badges.map((badge, index) => {
                    const IconComponent = badge.icon;
                    return (
                      <div key={index} className={`p-4 rounded-lg border-2 ${badge.earned ? 'border-yellow-300 bg-yellow-50' : 'border-gray-200 bg-gray-50'}`}>
                        <div className="flex items-center mb-2">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${badge.earned ? 'bg-yellow-500 text-white' : 'bg-gray-300 text-gray-500'}`}>
                            <IconComponent size={16} />
                          </div>
                          <h3 className={`font-medium ${badge.earned ? 'text-yellow-800' : 'text-gray-500'}`}>{badge.name}</h3>
                        </div>
                        <p className={`text-sm ${badge.earned ? 'text-yellow-700' : 'text-gray-400'}`}>{badge.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity & Progress */}
          <div className="lg:col-span-2 space-y-6">
            {/* Weekly Progress Chart */}
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Weekly Progress</h2>
                <p className="text-sm text-gray-600">Your daily point accumulation</p>
              </div>
              <div className="p-6">
                <div className="flex items-end justify-between h-32 space-x-2">
                  {gamificationData.weeklyProgress.map((day, index) => (
                    <div key={index} className="flex flex-col items-center flex-1">
                      <div 
                        className="bg-gradient-to-t from-blue-500 to-blue-300 rounded-t w-full transition-all duration-500"
                        style={{ height: `${(day.points / 200) * 100}%`, minHeight: '8px' }}
                      ></div>
                      <span className="text-xs text-gray-500 mt-2">{day.day}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Enhanced Recent Activity */}
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-900">Recent Activity</h2>
                  <Link to="/activity" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                    View All
                  </Link>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {recentActivity.map((activity) => {
                    const getActivityIcon = (tool) => {
                      switch(tool) {
                        case 'video-generator': return Video;
                        case 'audiobook-creator': return Headphones;
                        case 'book-analyzer': return BookOpen;
                        case 'plagiarism-checker': return Search;
                        default: return Activity;
                      }
                    };
                    const IconComponent = getActivityIcon(activity.tool);
                    
                    return (
                      <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <IconComponent className="text-primary-600" size={16} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-gray-900">{activity.type}</p>
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                              Completed
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 truncate">{activity.title}</p>
                          <div className="flex items-center mt-1 space-x-2">
                            <Clock className="text-gray-400" size={12} />
                            <p className="text-xs text-gray-400">{activity.time}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Quick Tips */}
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Tips & Updates</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center mb-1">
                      <Lightbulb className="text-blue-600 mr-2" size={16} />
                      <h3 className="font-medium text-blue-900">Pro Tip</h3>
                    </div>
                    <p className="text-sm text-blue-700">
                      Use the Book Analyzer before creating audiobooks to optimize voice settings.
                    </p>
                  </div>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center mb-1">
                      <Gift className="text-green-600 mr-2" size={16} />
                      <h3 className="font-medium text-green-900">New Feature</h3>
                    </div>
                    <p className="text-sm text-green-700">
                      Chapter detection is now available in the Audiobook Creator!
                    </p>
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

export default Dashboard;

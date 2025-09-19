import React, { useState } from 'react';
import { BookOpen, BarChart3, Clock, Smile, Puzzle, Tag, Target, GraduationCap, TrendingUp } from 'lucide-react';

const BookAnalyzer = () => {
  const [bookText, setBookText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState(null);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    // Simulate API call and analysis
    setTimeout(() => {
      setAnalysisResults({
        readingLevel: 'Grade 8-10',
        wordCount: 1247,
        readingTime: '6 minutes',
        keyThemes: ['Education', 'Technology', 'Innovation'],
        sentiment: 'Positive',
        complexity: 'Moderate'
      });
      setIsAnalyzing(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20 py-4 sm:py-8">
      <div className="max-w-6xl mx-auto px-3 sm:px-4 lg:px-6">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-purple-100 p-3 sm:p-4 rounded-full">
              <BookOpen className="text-purple-600" size={36} />
            </div>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            AI Book Analyzer
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            Get comprehensive insights about any text including reading level, themes, 
            sentiment analysis, and educational recommendations.
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 mb-6 sm:mb-8">
          <div className="space-y-6">
            {/* Input Section */}
            <div>
              <label htmlFor="bookText" className="block text-sm font-medium text-gray-700 mb-2">
                Book Content or Text
              </label>
              <textarea
                id="bookText"
                rows={8}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                placeholder="Paste the book content or upload a file for analysis..."
                value={bookText}
                onChange={(e) => setBookText(e.target.value)}
              />
              <div className="mt-2 flex items-center justify-between">
                <p className="text-sm text-gray-500">
                  {bookText.length} characters
                </p>
                <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                  Upload File
                </button>
              </div>
            </div>

            {/* Analysis Options */}
            <div className="border-t pt-4">
              <h3 className="text-lg font-medium text-gray-900 mb-3">Analysis Options</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                <div className="flex items-center">
                  <input
                    id="readingLevel"
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <label htmlFor="readingLevel" className="ml-2 block text-sm text-gray-900">
                    Reading Level
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    id="themes"
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <label htmlFor="themes" className="ml-2 block text-sm text-gray-900">
                    Key Themes
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    id="sentiment"
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <label htmlFor="sentiment" className="ml-2 block text-sm text-gray-900">
                    Sentiment
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    id="summary"
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <label htmlFor="summary" className="ml-2 block text-sm text-gray-900">
                    Summary
                  </label>
                </div>
              </div>
            </div>

            {/* Analyze Button */}
            <button
              onClick={handleAnalyze}
              disabled={!bookText.trim() || isAnalyzing}
              className={`w-full py-3 px-4 rounded-md text-white font-medium transition-colors duration-200 ${
                !bookText.trim() || isAnalyzing
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-primary-600 hover:bg-primary-700'
              }`}
            >
              {isAnalyzing ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Analyzing...
                </span>
              ) : (
                'Analyze Book'
              )}
            </button>
          </div>
        </div>

        {/* Analysis Results */}
        {analysisResults && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Analysis Results</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {/* Reading Level */}
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <BarChart3 className="text-blue-600 mr-2" size={20} />
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900">Reading Level</h3>
                </div>
                <p className="text-xl sm:text-2xl font-bold text-blue-600">{analysisResults.readingLevel}</p>
              </div>

              {/* Word Count */}
              <div className="bg-green-50 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <Target className="text-green-600 mr-2" size={20} />
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900">Word Count</h3>
                </div>
                <p className="text-xl sm:text-2xl font-bold text-green-600">{analysisResults.wordCount.toLocaleString()}</p>
              </div>

              {/* Reading Time */}
              <div className="bg-purple-50 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <Clock className="text-purple-600 mr-2" size={20} />
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900">Reading Time</h3>
                </div>
                <p className="text-xl sm:text-2xl font-bold text-purple-600">{analysisResults.readingTime}</p>
              </div>

              {/* Sentiment */}
              <div className="bg-yellow-50 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <Smile className="text-yellow-600 mr-2" size={20} />
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900">Sentiment</h3>
                </div>
                <p className="text-xl sm:text-2xl font-bold text-yellow-600">{analysisResults.sentiment}</p>
              </div>

              {/* Complexity */}
              <div className="bg-red-50 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <Puzzle className="text-red-600 mr-2" size={20} />
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900">Complexity</h3>
                </div>
                <p className="text-xl sm:text-2xl font-bold text-red-600">{analysisResults.complexity}</p>
              </div>

              {/* Key Themes */}
              <div className="bg-indigo-50 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <Tag className="text-indigo-600 mr-2" size={20} />
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900">Key Themes</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {analysisResults.keyThemes.map((theme, index) => (
                    <span key={index} className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded-full text-xs sm:text-sm">
                      {theme}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm">
            <div className="flex justify-center mb-3">
              <Target className="text-blue-500" size={28} />
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2 text-center">Detailed Analysis</h3>
            <p className="text-sm sm:text-base text-gray-600 text-center">Comprehensive insights into text complexity and structure</p>
          </div>
          <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm">
            <div className="flex justify-center mb-3">
              <GraduationCap className="text-green-500" size={28} />
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2 text-center">Educational Focus</h3>
            <p className="text-sm sm:text-base text-gray-600 text-center">Perfect for teachers and students analyzing literature</p>
          </div>
          <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm sm:col-span-2 lg:col-span-1">
            <div className="flex justify-center mb-3">
              <TrendingUp className="text-purple-500" size={28} />
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2 text-center">Visual Reports</h3>
            <p className="text-sm sm:text-base text-gray-600 text-center">Easy-to-understand charts and summaries</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookAnalyzer;

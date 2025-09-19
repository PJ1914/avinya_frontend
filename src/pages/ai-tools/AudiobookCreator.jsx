import React, { useState, useEffect } from 'react';
import { Headphones, Mic, BookOpen, Settings, Play, Pause, Download, Library, RefreshCw } from 'lucide-react';

const AudiobookCreator = () => {
  const [topic, setTopic] = useState('');
  const [duration, setDuration] = useState(3);
  const [emotion, setEmotion] = useState('neutral');
  const [isGenerating, setIsGenerating] = useState(false);
  const [audiobooks, setAudiobooks] = useState([]);
  const [currentAudiobook, setCurrentAudiobook] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSegment, setCurrentSegment] = useState(0);
  const [audio, setAudio] = useState(null);
  const [showLibrary, setShowLibrary] = useState(false);

  const API_BASE_URL = 'https://02cz8hx7-8000.inc1.devtunnels.ms';

  // Load audiobook library on component mount
  useEffect(() => {
    loadLibrary();
  }, []);

  const loadLibrary = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/library/`);
      const data = await response.json();
      if (data.success) {
        setAudiobooks(data.audiobooks);
      }
    } catch (error) {
      console.error('Error loading library:', error);
    }
  };

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    
    setIsGenerating(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/generate/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          topic,
          duration,
          emotion
        }),
      });

      const data = await response.json();
      if (data.success) {
        setCurrentAudiobook(data);
        // Refresh library
        await loadLibrary();
        // Clear form
        setTopic('');
      }
    } catch (error) {
      console.error('Error generating audiobook:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const retrieveAudiobook = async (firebaseId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/retrieve/${firebaseId}/`);
      const data = await response.json();
      if (data.success && data.audio_base64) {
        // Convert base64 to audio blob
        const audioBlob = base64ToBlob(data.audio_base64, 'audio/mpeg');
        const audioUrl = URL.createObjectURL(audioBlob);
        const newAudio = new Audio(audioUrl);
        setAudio(newAudio);
        setCurrentAudiobook(data);
        setCurrentSegment(0);
        setIsPlaying(false);
      }
    } catch (error) {
      console.error('Error retrieving audiobook:', error);
    }
  };

  const base64ToBlob = (base64, mimeType) => {
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: mimeType });
  };

  const togglePlayPause = () => {
    if (!audio) return;
    
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const downloadAudiobook = () => {
    if (!audio) return;
    
    const link = document.createElement('a');
    link.href = audio.src;
    link.download = `${currentAudiobook.topic}.mp3`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-gray-900 pt-20 py-4 sm:py-8">
      <div className="max-w-6xl mx-auto px-3 sm:px-4 lg:px-6">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-green-900/20 p-3 sm:p-4 rounded-full">
              <Headphones className="text-green-400" size={36} />
            </div>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
            AI Audiobook Creator
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto px-4">
            Transform any topic into professional audiobooks with natural-sounding AI voices. 
            Perfect for learning materials, literature, and educational content.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-4 mb-6">
          <button
            onClick={() => setShowLibrary(false)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              !showLibrary 
                ? 'bg-primary-500 text-white' 
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            Create New
          </button>
          <button
            onClick={() => setShowLibrary(true)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              showLibrary 
                ? 'bg-primary-500 text-white' 
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            <Library className="inline-block w-4 h-4 mr-2" />
            Library ({audiobooks.length})
          </button>
        </div>

        {!showLibrary ? (
          // Create New Audiobook
          <div className="bg-gray-800 rounded-lg shadow-lg p-4 sm:p-6 mb-6 sm:mb-8 border border-gray-700">
            <div className="space-y-6">
              {/* Topic Input */}
              <div>
                <label htmlFor="topic" className="block text-sm font-medium text-gray-300 mb-2">
                  Audiobook Topic
                </label>
                <input
                  id="topic"
                  type="text"
                  className="w-full px-3 py-3 bg-gray-700 border border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 text-white placeholder-gray-400"
                  placeholder="e.g., The Mystery of Ancient Egypt, Introduction to Machine Learning..."
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                />
                <p className="mt-2 text-sm text-gray-400">
                  Enter any topic you'd like to create an audiobook about
                </p>
              </div>

              {/* Settings */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Duration (minutes)
                  </label>
                  <select 
                    value={duration}
                    onChange={(e) => setDuration(parseInt(e.target.value))}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 text-white"
                  >
                    {[1,2,3,4,5,10,15,20,30,45,60].map(min => (
                      <option key={min} value={min}>{min} minute{min > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Voice Emotion
                  </label>
                  <select 
                    value={emotion}
                    onChange={(e) => setEmotion(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 text-white"
                  >
                    <option value="neutral">Neutral</option>
                    <option value="cheerful">Cheerful</option>
                    <option value="serious">Serious</option>
                    <option value="mystery">Mystery</option>
                  </select>
                </div>
              </div>

              {/* Generate Button */}
              <button
                onClick={handleGenerate}
                disabled={!topic.trim() || isGenerating}
                className={`w-full py-3 px-4 rounded-md text-white font-medium transition-colors duration-200 ${
                  !topic.trim() || isGenerating
                    ? 'bg-gray-600 cursor-not-allowed'
                    : 'bg-primary-500 hover:bg-primary-600'
                }`}
              >
                {isGenerating ? (
                  <span className="flex items-center justify-center">
                    <RefreshCw className="animate-spin -ml-1 mr-3 h-5 w-5" />
                    Generating Audiobook...
                  </span>
                ) : (
                  'Create Audiobook'
                )}
              </button>
            </div>
          </div>
        ) : (
          // Library View
          <div className="bg-gray-800 rounded-lg shadow-lg p-4 sm:p-6 mb-6 sm:mb-8 border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white">Your Audiobook Library</h2>
              <button
                onClick={loadLibrary}
                className="text-primary-400 hover:text-primary-300 p-2"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
            </div>
            {audiobooks.length === 0 ? (
              <div className="text-center py-8">
                <Headphones className="mx-auto h-12 w-12 text-gray-500 mb-4" />
                <p className="text-gray-400">No audiobooks yet. Create your first one!</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {audiobooks.map((book) => (
                  <div key={book.id} className="bg-gray-700 rounded-lg p-4 hover:bg-gray-600 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-white">{book.topic}</h3>
                        <p className="text-sm text-gray-400">
                          {book.duration} min • {book.emotion} • {book.segment_count} segments
                        </p>
                        <p className="text-xs text-gray-500">
                          Created: {new Date(book.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <button
                        onClick={() => retrieveAudiobook(book.id)}
                        className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-md ml-4"
                      >
                        Load
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Current Audiobook Player */}
        {currentAudiobook && (
          <div className="bg-gray-800 rounded-lg shadow-lg p-4 sm:p-6 mb-6 border border-gray-700">
            <h2 className="text-xl font-bold text-white mb-4">Now Playing</h2>
            <div className="bg-gray-700 rounded-lg p-4">
              <h3 className="font-semibold text-white text-lg mb-2">{currentAudiobook.topic}</h3>
              <div className="flex items-center justify-between mb-4">
                <p className="text-gray-400">
                  {currentAudiobook.duration} minutes • {currentAudiobook.emotion} voice • {currentAudiobook.segment_count} segments
                </p>
                <p className="text-sm text-gray-500">
                  Generated in {currentAudiobook.generation_time}
                </p>
              </div>
              
              {/* Audio Controls */}
              <div className="flex items-center space-x-4 mb-4">
                <button
                  onClick={togglePlayPause}
                  disabled={!audio}
                  className="bg-primary-500 hover:bg-primary-600 disabled:bg-gray-600 text-white p-3 rounded-full"
                >
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                </button>
                <button
                  onClick={downloadAudiobook}
                  disabled={!audio}
                  className="bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white p-3 rounded-full"
                >
                  <Download className="w-5 h-5" />
                </button>
              </div>

              {/* Segments */}
              {currentAudiobook.segments && (
                <div className="space-y-2">
                  <h4 className="font-medium text-white">Segments:</h4>
                  <div className="max-h-40 overflow-y-auto space-y-2">
                    {currentAudiobook.segments.map((segment, index) => (
                      <div 
                        key={index}
                        className={`p-3 rounded text-sm ${
                          currentSegment === index 
                            ? 'bg-primary-600 text-white' 
                            : 'bg-gray-600 text-gray-300'
                        }`}
                      >
                        <p className="text-xs opacity-75 mb-1">
                          {segment.start_time}s - {segment.end_time}s ({segment.duration}s)
                        </p>
                        <p>{segment.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-gray-800 rounded-lg p-4 sm:p-6 shadow-sm border border-gray-700">
            <div className="flex justify-center mb-3">
              <Mic className="text-blue-400" size={28} />
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-white mb-2 text-center">Natural Voices</h3>
            <p className="text-sm sm:text-base text-gray-400 text-center">Human-like AI voices with proper pronunciation</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 sm:p-6 shadow-sm border border-gray-700">
            <div className="flex justify-center mb-3">
              <BookOpen className="text-green-400" size={28} />
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-white mb-2 text-center">Smart Generation</h3>
            <p className="text-sm sm:text-base text-gray-400 text-center">AI creates content and segments automatically</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 sm:p-6 shadow-sm sm:col-span-2 lg:col-span-1 border border-gray-700">
            <div className="flex justify-center mb-3">
              <Settings className="text-purple-400" size={28} />
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-white mb-2 text-center">Customizable</h3>
            <p className="text-sm sm:text-base text-gray-400 text-center">Adjust emotion, duration, and voice style</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AudiobookCreator;

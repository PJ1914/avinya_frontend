import React, { useState } from 'react';
import { Video, Zap, Palette, Smartphone, Library } from 'lucide-react';
import VideoForm from '../../components/video/VideoForm';
import VideoPlayer from '../../components/video/VideoPlayer';
import VideoLibrary from '../../components/video/VideoLibrary';

const VideoGenerator = () => {
  const [currentVideoId, setCurrentVideoId] = useState(null);
  const [showLibrary, setShowLibrary] = useState(false);

  const handleVideoReady = (docId) => {
    setCurrentVideoId(docId);
    setShowLibrary(false); // Switch back to generator view to show new video
  };

  const handleVideoSelect = (docId) => {
    setCurrentVideoId(docId);
    setShowLibrary(false); // Switch to generator view to show selected video
  };

  return (
    <div className="min-h-screen bg-gray-900 pt-20 py-4 sm:py-8">
      <div className="max-w-6xl mx-auto px-3 sm:px-4 lg:px-6">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-blue-900/20 p-3 sm:p-4 rounded-full">
              <Video className="text-blue-400" size={36} />
            </div>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
            AI Video Generator
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto px-4">
            Create engaging educational videos from text prompts. Perfect for presentations, 
            tutorials, and interactive learning content.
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
            Generate Video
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
            Video Library
          </button>
        </div>

        {!showLibrary ? (
          // Generator View
          <div className="space-y-6">
            {/* Video Form and Player */}
            <div className="flex flex-col lg:flex-row gap-6 items-start">
              <VideoForm onVideoReady={handleVideoReady} />
              {currentVideoId && (
                <div className="flex-1">
                  <VideoPlayer docId={currentVideoId} />
                </div>
              )}
            </div>

            {/* Instructions */}
            {!currentVideoId && (
              <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <h3 className="text-lg font-medium text-white mb-3">How to Generate Videos:</h3>
                <ol className="space-y-2 text-gray-300">
                  <li className="flex items-start">
                    <span className="bg-primary-500 text-white text-sm rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5">1</span>
                    Enter a descriptive topic for your educational video
                  </li>
                  <li className="flex items-start">
                    <span className="bg-primary-500 text-white text-sm rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5">2</span>
                    Set the desired duration (5-300 seconds)
                  </li>
                  <li className="flex items-start">
                    <span className="bg-primary-500 text-white text-sm rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5">3</span>
                    Click "Generate Video" and wait for AI to create your content
                  </li>
                  <li className="flex items-start">
                    <span className="bg-primary-500 text-white text-sm rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5">4</span>
                    Your video will appear here once generation is complete
                  </li>
                </ol>
              </div>
            )}
          </div>
        ) : (
          // Library View
          <VideoLibrary onVideoSelect={handleVideoSelect} />
        )}
      </div>
    </div>
  );
};

export default VideoGenerator;

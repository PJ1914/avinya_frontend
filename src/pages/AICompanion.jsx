import React, { useEffect } from 'react';
import { Bot, Mic, MessageCircle, Sparkles, Zap, Brain, Headphones, Volume2 } from 'lucide-react';

const AICompanion = () => {
  useEffect(() => {
    // Load the Vapi AI SDK script
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/@vapi-ai/client-sdk-react/dist/embed/widget.umd.js';
    script.async = true;
    document.head.appendChild(script);

    // Cleanup function - Remove script when component unmounts
    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  const features = [
    {
      icon: Mic,
      title: 'Voice Conversations',
      description: 'Talk naturally with AI using advanced speech recognition',
      color: 'bg-green-500'
    },
    {
      icon: MessageCircle,
      title: 'Text Chat',
      description: 'Type your questions and get instant intelligent responses',
      color: 'bg-blue-500'
    },
    {
      icon: Brain,
      title: 'AI Intelligence',
      description: 'Powered by advanced AI to understand complex topics',
      color: 'bg-purple-500'
    },
    {
      icon: Volume2,
      title: 'Natural Speech',
      description: 'High-quality voice synthesis for realistic conversations',
      color: 'bg-teal-500'
    }
  ];

  const benefits = [
    { title: 'Instant Help', description: 'Get immediate answers to your questions', icon: Zap },
    { title: 'Learning Support', description: 'Assistance with AI and ML concepts', icon: Bot },
    { title: 'Tool Guidance', description: 'Help navigating our AI tools', icon: Sparkles },
    { title: 'Research Assistant', description: 'Support for academic and professional work', icon: Headphones }
  ];

  return (
    <div 
      className="min-h-screen bg-gray-900"
      style={{ 
        backgroundColor: '#111827', // gray-900
        paddingTop: '4rem', // 64px for navbar height
        minHeight: '100vh'
      }}
    >
      <div className="py-8 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="mb-8">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-r from-teal-500 to-blue-600 rounded-full flex items-center justify-center animate-pulse">
                  <Bot className="w-10 h-10 text-white" />
                </div>
                <div className="absolute inset-0 w-20 h-20 bg-gradient-to-r from-teal-500 to-blue-600 rounded-full opacity-75 animate-ping"></div>
                <Sparkles className="absolute -top-1 -right-1 w-5 h-5 text-yellow-500 animate-bounce" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-white mb-4">
              AI <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400">Companion</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Your intelligent learning companion powered by advanced AI. Get instant help, explanations, and guidance for all your educational and research needs.
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div key={index} className="bg-gray-800 rounded-xl shadow-sm border border-gray-700 p-6 hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 ${feature.color} rounded-lg flex items-center justify-center mb-4`}>
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* How to Use Section */}
        <div className="bg-gray-800 rounded-xl shadow-sm border border-gray-700 p-8 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">How to Get Started</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mic className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">🎤 Voice Chat</h3>
              <p className="text-gray-400">
                Click the AI widget in the bottom-right corner and start speaking. 
                The AI will respond with both voice and text for a natural conversation experience.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">💬 Text Chat</h3>
              <p className="text-gray-400">
                Use the chat interface to type your questions and receive instant, 
                intelligent responses tailored to your learning needs.
              </p>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">What Can AI Companion Help You With?</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                    <IconComponent className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{benefit.title}</h3>
                    <p className="text-gray-600 text-sm">{benefit.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to Start Your AI Conversation?</h2>
          <p className="text-gray-600 mb-6">
            Look for the AI widget in the bottom-right corner of your screen to begin interacting with your intelligent companion.
          </p>
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-teal-500 to-blue-600 text-white px-6 py-3 rounded-lg">
            <Bot className="w-5 h-5" />
            <span className="font-medium">AI Widget Available Below</span>
            <Sparkles className="w-4 h-4 animate-pulse" />
          </div>
        </div>
      </div>

      {/* Vapi AI Widget */}
      <div style={{ position: 'relative', zIndex: 40 }}>
        <vapi-widget
          public-key="1b738154-18a6-467e-82ce-8495484dec94"
          assistant-id="49066f2f-3159-4844-86bf-50b2bc8c5d64"
          mode="voice"
          theme="dark"
          base-bg-color="#000000"
          accent-color="#14B8A6"
          cta-button-color="#000000"
          cta-button-text-color="#ffffff"
          border-radius="large"
          size="full"
          position="bottom-right"
          title="TALK WITH AI"
          start-button-text="Start"
          end-button-text="End Call"
          chat-first-message="Hey, How can I help you today?"
          chat-placeholder="Type your message..."
          voice-show-transcript="true"
          consent-required="true"
          consent-title="Terms and Conditions"
          consent-content='By clicking "Agree," and each time I interact with this AI agent, I consent to the recording, storage, and sharing of my communications with third-party service providers, and as otherwise described in our Terms of Service.'
          consent-storage-key="vapi_widget_consent"
        />
      </div>
      </div>
    </div>
  );
};

export default AICompanion;

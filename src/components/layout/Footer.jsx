import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, Mail, Brain, BookOpen, Zap, MessageCircle } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    platform: [
      { name: 'Dashboard', href: '/dashboard' },
      { name: 'AI Companion', href: '/ai-companion' },
      { name: 'AI Tools', href: '/ai-tools' },
      { name: 'Activity', href: '/activity' },
    ],
    tools: [
      { name: 'Video Generator', href: '/ai-tools/video-generator' },
      { name: 'Audiobook Creator', href: '/ai-tools/audiobook-creator' },
      { name: 'Book Analyzer', href: '/ai-tools/book-analyzer' },
      { name: 'Plagiarism Checker', href: '/ai-tools/plagiarism-checker' },
    ],
    resources: [
      { name: 'Getting Started', href: '/login' },
      { name: 'AI Learning Guide', href: '/ai-companion' },
      { name: 'User Profile', href: '/profile' },
      { name: 'Help Center', href: '/help' },
    ],
    company: [
      { name: 'About NeuroNet', href: '/about' },
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'Contact Us', href: '/contact' },
    ]
  };

  const socialLinks = [
    { name: 'GitHub', icon: Github, href: '#' },
    { name: 'Twitter', icon: Twitter, href: '#' },
    { name: 'LinkedIn', icon: Linkedin, href: '#' },
    { name: 'Email', icon: Mail, href: 'mailto:support@neuronet.ai' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-4">
              <div className="h-10 w-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <span className="ml-3 text-2xl font-bold">NeuroNet</span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Empowering education through artificial intelligence. Create, learn, and innovate 
              with our comprehensive suite of AI-powered learning tools.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200 p-2 rounded-lg hover:bg-gray-800"
                    aria-label={social.name}
                  >
                    <IconComponent className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Zap className="h-5 w-5 mr-2 text-blue-400" />
              Platform
            </h3>
            <ul className="space-y-3">
              {footerLinks.platform.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* AI Tools Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <BookOpen className="h-5 w-5 mr-2 text-green-400" />
              AI Tools
            </h3>
            <ul className="space-y-3">
              {footerLinks.tools.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <MessageCircle className="h-5 w-5 mr-2 text-purple-400" />
              Resources
            </h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Feature Highlights */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start mb-2">
                <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center mr-3">
                  <Brain className="w-4 h-4 text-blue-400" />
                </div>
                <h4 className="font-semibold">AI-Powered Learning</h4>
              </div>
              <p className="text-gray-400 text-sm">Advanced artificial intelligence to enhance your educational experience.</p>
            </div>
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start mb-2">
                <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center mr-3">
                  <Zap className="w-4 h-4 text-green-400" />
                </div>
                <h4 className="font-semibold">Lightning Fast</h4>
              </div>
              <p className="text-gray-400 text-sm">Instant results with optimized AI processing for seamless learning.</p>
            </div>
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start mb-2">
                <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center mr-3">
                  <BookOpen className="w-4 h-4 text-purple-400" />
                </div>
                <h4 className="font-semibold">Comprehensive Tools</h4>
              </div>
              <p className="text-gray-400 text-sm">Complete suite of educational tools for every learning need.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} NeuroNet. All rights reserved. Empowering education through AI.
            </div>
            <div className="flex space-x-6">
              {footerLinks.company.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
          
          {/* Additional Info */}
          <div className="mt-4 pt-4 border-t border-gray-800 text-center">
            <p className="text-gray-500 text-xs">
              Built with ❤️ for educators and learners worldwide. 
              <span className="mx-2">•</span>
              Powered by cutting-edge AI technology.
              <span className="mx-2">•</span>
              Free for everyone, forever.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

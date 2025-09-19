import React from 'react';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
            About NeuroNet
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-xl text-gray-500">
            Learn more about our mission to democratize artificial intelligence and neural networks.
          </p>
        </div>
        
        <div className="mt-16 prose prose-lg mx-auto">
          <p>
            NeuroNet is at the forefront of artificial intelligence innovation, providing cutting-edge 
            neural network solutions that empower businesses to harness the full potential of their data.
          </p>
          
          <p>
            Founded by a team of AI researchers and industry experts, we believe that advanced 
            machine learning capabilities should be accessible to organizations of all sizes.
          </p>
          
          <h2>Our Mission</h2>
          <p>
            To democratize artificial intelligence by providing powerful, easy-to-use neural network 
            tools that help businesses make smarter decisions and automate complex processes.
          </p>
          
          <h2>Our Values</h2>
          <ul>
            <li>Innovation in AI research and development</li>
            <li>Accessibility and ease of use</li>
            <li>Ethical AI practices</li>
            <li>Customer success and support</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;

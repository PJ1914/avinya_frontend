import React from 'react';

const ServicesPage = () => {
  const services = [
    {
      title: "Custom Neural Networks",
      description: "Tailored neural network architectures designed specifically for your business needs.",
      features: ["Custom model development", "Performance optimization", "Scalable solutions"]
    },
    {
      title: "AI Consulting",
      description: "Expert guidance on implementing AI strategies and choosing the right technologies.",
      features: ["Strategy development", "Technology assessment", "Implementation planning"]
    },
    {
      title: "Model Training",
      description: "Professional model training services using state-of-the-art techniques and infrastructure.",
      features: ["Large-scale training", "Hyperparameter optimization", "Transfer learning"]
    },
    {
      title: "API Integration",
      description: "Seamless integration of AI models into your existing systems and workflows.",
      features: ["REST API endpoints", "Real-time inference", "Batch processing"]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
            Our Services
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-xl text-gray-500">
            Comprehensive AI solutions to transform your business operations.
          </p>
        </div>
        
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-6">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-500">
                    <svg className="h-4 w-4 text-primary-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;

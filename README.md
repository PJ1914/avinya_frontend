# NeuroNet Frontend

A modern React frontend application built with Vite and Tailwind CSS for neural network and AI services.

## 🚀 Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: React's built-in useState and useContext hooks
- **Data Fetching**: Axios
- **Routing**: React Router DOM

## 📁 Project Structure

```
src/
├── components/           # Reusable components
│   ├── layout/          # Layout components (Navbar, Footer, etc.)
│   └── ui/              # UI components (Button, Input, Card, etc.)
├── pages/               # Page components
├── services/            # API services and external integrations
├── config/              # Configuration files
├── hooks/               # Custom React hooks
├── utils/               # Utility functions
└── assets/              # Static assets (images, icons, etc.)
```

## 🛠️ Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Preview production build**:
   ```bash
   npm run preview
   ```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

### API Configuration

The API configuration is located in `src/config/app.config.js`. Update the base URL when your Django backend is ready.

## 📱 Features

- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Modern UI**: Clean and professional interface
- **Component Architecture**: Reusable and maintainable components
- **API Integration**: Ready for Django backend integration
- **Form Handling**: Custom hooks for form validation and submission
- **Error Handling**: Comprehensive error handling and user feedback
- **Performance**: Optimized with Vite for fast development and production builds

## 🎨 UI Components

The project includes a comprehensive set of reusable UI components:

- **Button**: Multiple variants (primary, secondary, outline, ghost, danger)
- **Input**: Form inputs with validation and error states
- **Card**: Flexible card component with header, content, and footer
- **Navbar**: Responsive navigation with mobile menu

## 🔗 API Services

Pre-configured API services for:

- Neural network model management
- Contact form submissions
- Newsletter subscriptions
- Authentication (ready for implementation)

## 📋 Pages

- **Landing Page**: Hero section with features and call-to-action
- **About Page**: Company information and mission
- **Services Page**: Detailed service offerings
- **Contact Page**: Contact form with company information

## 🚀 Getting Started

1. The development server will start at `http://localhost:5173`
2. The project is configured to work with a Django backend at `http://localhost:8000/api`
3. Update the API base URL in the configuration when your backend is ready
4. All components are built with Tailwind CSS for easy customization

## 🎯 Next Steps

1. **Backend Integration**: Connect to your Django backend APIs
2. **Authentication**: Implement user login/signup functionality
3. **Dashboard**: Create user dashboard for managing neural networks
4. **Model Interface**: Build interface for model training and inference
5. **Real-time Updates**: Add WebSocket support for real-time model training status

## 📄 License

This project is proprietary and confidential.

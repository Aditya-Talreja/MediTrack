import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import DiseasePredictor from './components/DiseasePredictor';
import ChatBot from './components/ChatBot';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mounted, setMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const tabs = [
    { 
      id: 'dashboard', 
      label: 'Dashboard', 
      icon: '🏠',
      description: 'Project Overview'
    },
    { 
      id: 'chatbot', 
      label: 'AI Chatbot', 
      icon: '💬',
      description: 'Gemini AI Assistant'
    },
    { 
      id: 'predictor', 
      label: 'Disease Predictor', 
      icon: '🔬',
      description: 'ML Diagnosis Tool'
    }
  ];

  useEffect(() => {
    // Simulate app initialization
    const timer = setTimeout(() => {
      setMounted(true);
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  // Handle navigation from Dashboard component
  const handleNavigate = (route) => {
    if (route === 'chatbot') {
      setActiveTab('chatbot');
    } else if (route === 'disease-predictor') {
      setActiveTab('predictor');
    }
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="loading-container">
          <div className="loading-spinner">
            <div className="spinner-ring"></div>
            <div className="spinner-ring spinner-ring-delay"></div>
          </div>
          <p>Loading MediTrack Platform...</p>
        </div>
      );
    }

    switch (activeTab) {
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigate} />;
      case 'chatbot':
        return <ChatBot />;
      case 'predictor':
        return <DiseasePredictor />;
      default:
        return <Dashboard onNavigate={handleNavigate} />;
    }
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    
    // Add analytics or logging here if needed
    console.log(`Navigated to: ${tabId}`);
  };

  if (isLoading) {
    return (
      <div className="app-loading">
        <div className="loading-logo">
          <div className="logo-icon">
            <div className="pulse-ring"></div>
            <div className="pulse-ring pulse-ring-delay"></div>
            🏥
          </div>
          <h1>MediTrack</h1>
        </div>
        <div className="loading-bar">
          <div className="loading-progress"></div>
        </div>
        <p>Initializing Health Assistant Platform...</p>
      </div>
    );
  }

  return (
    <div className="App">
      {/* Animated Background */}
      <div className="background-animation">
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
          <div className="shape shape-5"></div>
        </div>
      </div>

      {/* Vertical Sidebar Navigation */}
      <aside className={`sidebar ${mounted ? 'slide-in-left' : ''}`}>
        <div className="sidebar-header">
          <div className="logo-section">
            <div className="logo-icon">
              <div className="pulse-ring"></div>
              <div className="pulse-ring pulse-ring-delay"></div>
              🏥
            </div>
            <div className="logo-text">
              <h1>MediTrack</h1>
              <span className="logo-version">v1.0</span>
            </div>
          </div>
        </div>
        
        <nav className="sidebar-nav">
          {tabs.map((tab) => (
            <button 
              key={tab.id}
              className={`nav-button ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => handleTabChange(tab.id)}
              aria-label={`Navigate to ${tab.label}`}
              title={tab.description}
            >
              <div className="nav-icon">{tab.icon}</div>
              <div className="nav-content">
                <span className="nav-label">{tab.label}</span>
                <span className="nav-description">{tab.description}</span>
              </div>
              <div className="nav-indicator"></div>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="status-indicator">
            <div className="status-dot"></div>
            <span>System Online</span>
          </div>
          <div className="footer-info">
            <small>Powered by AI & ML</small>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        <div className="content-wrapper">
          <div className="content-header">
            <div className="breadcrumb">
              <span className="breadcrumb-home">🏠</span>
              <span className="breadcrumb-separator">›</span>
              <span className="breadcrumb-current">
                {tabs.find(tab => tab.id === activeTab)?.label || 'Dashboard'}
              </span>
            </div>
            <div className="content-actions">
              <button 
                className="help-button"
                title="Get Help"
                onClick={() => console.log('Help clicked')}
              >
                ❓
              </button>
            </div>
          </div>
          
          <div className="content-body">
            {renderContent()}
          </div>
        </div>
      </main>

      {/* Global Error Boundary could go here */}
      {/* Toast notifications could go here */}
    </div>
  );
}

export default App;
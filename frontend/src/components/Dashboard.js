import React from 'react';
import './Dashboard.css';

const Dashboard = ({ onNavigate }) => {
  const features = [
    {
      icon: '💬',
      title: 'Gemini AI Chatbot',
      description: 'Intelligent medical assistant powered by Google\'s Gemini AI',
      capabilities: [
        'Medical Q&A',
        'Symptom Discussion',
        'Health Information',
        'Treatment Guidance'
      ],
      color: '#4f46e5',
      route: 'chatbot'
    },
    {
      icon: '🔬',
      title: 'Disease Predictor',
      description: 'ML model trained to predict diseases based on input symptoms',
      capabilities: [
        'Symptom Analysis',
        'Disease Prediction',
        'Confidence Scoring',
        'Multiple Outcomes'
      ],
      color: '#059669',
      route: 'disease-predictor'
    }
  ];

  const stats = [
    { label: 'AI Models', value: '2', icon: '🤖' },
    { label: 'Supported Diseases', value: '40+', icon: '🏥' },
    { label: 'Accuracy Rate', value: '88%', icon: '📊' },
    { label: 'Response Time', value: '<2s', icon: '⚡' }
  ];

  const handleFeatureClick = (route) => {
    if (onNavigate) {
      onNavigate(route);
    }
  };

  const handleChatbotClick = () => {
    handleFeatureClick('chatbot');
  };

  const handleDiseasePredicatorClick = () => {
    handleFeatureClick('disease-predictor');
  };

  return (
    <div className="dashboard">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-icon">✨</span>
            <span>AI-Powered Healthcare Platform</span>
          </div>
          <h1 className="hero-title">
            Welcome to <span className="gradient-text">MediTrack</span>
          </h1>
          <p className="hero-description">
            Experience the future of medical assistance with our dual AI system. 
            Get instant health insights through our Gemini-powered chatbot and 
            accurate disease predictions using advanced machine learning.
          </p>
          
          <div className="hero-actions">
            <button className="cta-button primary" onClick={handleChatbotClick}>
              <span>💬</span>
              Chat with AI Assistant
            </button>
            <button className="cta-button secondary" onClick={handleDiseasePredicatorClick}>
              <span>🔬</span>
              Try Disease Predictor
            </button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="floating-card card-1">
            <div className="card-icon">💬</div>
            <div className="card-content">
              <h4>AI Chat Assistant</h4>
              <p>Powered by Gemini AI</p>
            </div>
          </div>
          
          <div className="floating-card card-2">
            <div className="card-icon">🔬</div>
            <div className="card-content">
              <h4>Disease Prediction</h4>
              <p>ML-based Analysis</p>
            </div>
          </div>

          <div className="floating-card card-3">
            <div className="card-icon">📊</div>
            <div className="card-content">
              <h4>Accuracy Insights</h4>
              <p>85% Success Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card" style={{ '--delay': `${index * 0.1}s` }}>
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-header">
          <h2 className="section-title">Dual AI System</h2>
          <p className="section-subtitle">
            Two powerful AI models working together to provide comprehensive healthcare assistance
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="feature-card clickable-card"
              style={{ '--accent-color': feature.color, '--delay': `${index * 0.2}s` }}
              onClick={() => handleFeatureClick(feature.route)}
            >
              <div className="feature-header">
                <div className="feature-icon">{feature.icon}</div>
                <div className="feature-info">
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                </div>
              </div>

              <div className="feature-capabilities">
                <h4>Key Capabilities:</h4>
                <ul className="capabilities-list">
                  {feature.capabilities.map((capability, capIndex) => (
                    <li key={capIndex} className="capability-item">
                      <span className="capability-dot"></span>
                      {capability}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="feature-action">
                <button className="feature-button">
                  Try {feature.title} →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Technology Section */}
      <section className="technology-section">
        <div className="tech-container">
          <div className="tech-content">
            <h2 className="tech-title">Built with Cutting-Edge Technology</h2>
            <p className="tech-description">
              Our platform leverages the latest in artificial intelligence and machine learning 
              to deliver accurate, fast, and reliable healthcare assistance.
            </p>
            
            <div className="tech-features">
              <div className="tech-feature">
                <div className="tech-feature-icon">🧠</div>
                <div className="tech-feature-content">
                  <h4>Google Gemini AI</h4>
                  <p>Advanced natural language processing for intelligent conversations</p>
                </div>
              </div>
              
              <div className="tech-feature">
                <div className="tech-feature-icon">⚙️</div>
                <div className="tech-feature-content">
                  <h4>Machine Learning Models</h4>
                  <p>Trained on extensive medical datasets for accurate predictions</p>
                </div>
              </div>
              
              <div className="tech-feature">
                <div className="tech-feature-icon">🔒</div>
                <div className="tech-feature-content">
                  <h4>Privacy & Security</h4>
                  <p>Your health data is processed securely and never stored</p>
                </div>
              </div>
            </div>
          </div>

          <div className="tech-visual">
            <div className="tech-diagram">
              <div className="diagram-node node-1">
                <span>User Input</span>
              </div>
              <div className="diagram-node node-2">
                <span>AI Processing</span>
              </div>
              <div className="diagram-node node-3">
                <span>Smart Output</span>
              </div>
              <div className="connection connection-1"></div>
              <div className="connection connection-2"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
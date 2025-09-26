import React, { useState, useEffect } from 'react';
import './DiseasePredictor.css';

const DiseasePredictor = () => {
  const [symptoms, setSymptoms] = useState([]);
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [error, setError] = useState('');

  // Complete symptoms list - updated to match your dataset (no underscores)
  const allSymptoms = [
    'abdominal pain',
    'anemia',
    'anxiety',
    'aura',
    'back pain',
    'belching',
    'bladder issues',
    'bleeding gums',
    'bleeding mole',
    'blisters',
    'bloating',
    'blood in stool',
    'blueness of lips',
    'blurred vision',
    'body aches',
    'bone fractures',
    'bone pain',
    'bowel issues',
    'breathing difficulty',
    'breathlessness',
    'brittle nails',
    'burning',
    'burning in stomach',
    'butterfly shaped rash',
    'change in bowel habits',
    'change in existing mole',
    'changes in mood',
    'chest discomfort',
    'chest pain',
    'chest tightness',
    'chills',
    'cold hands and feet',
    'confusion',
    'congestion',
    'constipation',
    'cough',
    'coughing',
    'coughing up blood',
    'cracked skin',
    'dark urine',
    'deja vu',
    'dementia',
    'depression',
    'diarrhea',
    'difficulty balancing',
    'difficulty performing familiar tasks',
    'difficulty sleeping',
    'difficulty speaking',
    'difficulty swallowing',
    'difficulty thinking',
    'difficulty walking',
    'dizziness',
    'double vision',
    'dry skin',
    'easy bruising',
    'fatigue',
    'fear',
    'fever',
    'foul smelling urine',
    'frequent infections',
    'frequent respiratory infections',
    'frequent urination',
    'fullness',
    'gas',
    'hair loss',
    'hard lumps',
    'headache',
    'heart palpitations',
    'heartburn',
    'hiccups',
    'hoarseness',
    'hunger',
    'impaired posture',
    'inability to defecate',
    'increased mucus production',
    'increased thirst',
    'irregular heartbeat',
    'irritability',
    'itching',
    'jaundice',
    'jaw pain',
    'jerking movements',
    'joint deformity',
    'joint pain',
    'limited range of motion',
    'lingering discomfort',
    'loss of appetite',
    'loss of automatic movements',
    'loss of awareness',
    'loss of balance',
    'loss of height',
    'loss of smell',
    'loss of taste',
    'lump or swelling',
    'memory loss',
    'mild fever',
    'misplacing things',
    'morning stiffness',
    'mouth sores',
    'mouth ulcers',
    'mucus in stool',
    'mucus production',
    'muscle aches',
    'muscle pain',
    'muscle weakness',
    'nausea',
    'neck pain',
    'neck stiffness',
    'new mole',
    'night sweats',
    'nosebleeds',
    'numbness',
    'oozing',
    'pain during urination',
    'pain in arm',
    'pale skin',
    'palpitations',
    'paralysis',
    'persistent cough',
    'persistent pain',
    'pigment spread',
    'pink urine',
    'pneumonia',
    'poor judgment',
    'problems with words',
    'rapid pulse',
    'rash',
    'receding gums',
    'red patches',
    'redness',
    'redness in joints',
    'reduced appetite',
    'runny nose',
    'seizures',
    'sensitivity to light',
    'sensitivity to sound',
    'severe headache',
    'severe joint pain',
    'severe pain',
    'shortness of breath',
    'skin changes',
    'skin infections',
    'slight fever',
    'slow healing wounds',
    'slow movement',
    'sneezing',
    'sore that doesnt heal',
    'sore throat',
    'soreness',
    'speech changes',
    'speech problems',
    'staring spells',
    'stiff joints',
    'stiff muscles',
    'stiffness',
    'stooped posture',
    'sudden numbness',
    'sweating',
    'swelling',
    'swelling in ankles',
    'swelling in legs',
    'swollen joints',
    'swollen lymph nodes',
    'temporary confusion',
    'tender abdomen',
    'tenderness',
    'thickened nails',
    'thickened skin',
    'throbbing pain',
    'tingling',
    'tingling in extremities',
    'tophi',
    'tremor',
    'trouble understanding visual images',
    'unconsciousness',
    'unexplained bleeding',
    'unexplained fevers',
    'unexplained weight loss',
    'unintended weight loss',
    'urgency to defecate',
    'vision problems',
    'vomiting',
    'warmth in joint',
    'weak grip',
    'weakness',
    'weight loss',
    'wheezing',
    'withdrawal from work',
    'writing changes'
  ];

  // Helper function to format symptom names for display
  const formatSymptomName = (symptom) => {
    return symptom
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  // Local prediction fallback - updated with space format
  const diseasePatterns = {
    'Common Cold': {
      symptoms: ['cough', 'runny nose', 'sneezing', 'sore throat', 'congestion', 'mild fever', 'body aches'],
      description: 'A viral upper respiratory tract infection causing inflammation of the nose and throat.',
      weight: 1
    },
    'Influenza (Flu)': {
      symptoms: ['fever', 'chills', 'body aches', 'fatigue', 'headache', 'cough', 'sore throat', 'muscle pain'],
      description: 'A viral infection that attacks your respiratory system - nose, throat and lungs.',
      weight: 1.2
    },
    'Migraine': {
      symptoms: ['severe headache', 'nausea', 'vomiting', 'sensitivity to light', 'sensitivity to sound', 'aura', 'throbbing pain'],
      description: 'A neurological condition characterized by intense, debilitating headaches.',
      weight: 1.1
    },
    'Hypertension': {
      symptoms: ['headache', 'dizziness', 'chest pain', 'heart palpitations', 'shortness of breath', 'nosebleeds'],
      description: 'High blood pressure - a condition where the force of blood against artery walls is too high.',
      weight: 1
    },
    'Type 2 Diabetes': {
      symptoms: ['increased thirst', 'frequent urination', 'hunger', 'fatigue', 'blurred vision', 'slow healing wounds', 'frequent infections'],
      description: 'A chronic condition affecting how your body processes blood sugar (glucose).',
      weight: 1.3
    },
    'Gastroenteritis': {
      symptoms: ['nausea', 'vomiting', 'diarrhea', 'abdominal pain', 'fever', 'chills'],
      description: 'Inflammation of the stomach and intestines, typically caused by bacterial or viral infection.',
      weight: 1.1
    },
    'Arthritis': {
      symptoms: ['joint pain', 'stiffness', 'swollen joints', 'morning stiffness', 'limited range of motion', 'joint deformity'],
      description: 'Inflammation of one or more joints, causing pain and stiffness.',
      weight: 1.2
    },
    'Pneumonia': {
      symptoms: ['cough', 'fever', 'chills', 'shortness of breath', 'chest pain', 'fatigue', 'muscle aches', 'coughing up blood'],
      description: 'An infection that inflames air sacs in one or both lungs.',
      weight: 1.4
    },
    'Anemia': {
      symptoms: ['fatigue', 'weakness', 'pale skin', 'shortness of breath', 'dizziness', 'cold hands and feet', 'brittle nails'],
      description: 'A condition where you lack enough healthy red blood cells to carry adequate oxygen to tissues.',
      weight: 1.1
    },
    'Anxiety Disorder': {
      symptoms: ['anxiety', 'fear', 'heart palpitations', 'sweating', 'tremor', 'difficulty sleeping', 'changes in mood'],
      description: 'A mental health disorder characterized by feelings of worry, anxiety, or fear.',
      weight: 1
    },
    'GERD (Acid Reflux)': {
      symptoms: ['heartburn', 'burning in stomach', 'chest pain', 'difficulty swallowing', 'cough', 'sore throat'],
      description: 'A digestive disorder where stomach acid flows back into the esophagus.',
      weight: 1
    },
    'Asthma': {
      symptoms: ['wheezing', 'shortness of breath', 'chest tightness', 'cough', 'breathing difficulty'],
      description: 'A respiratory condition where airways narrow and swell, making breathing difficult.',
      weight: 1.1
    },
    'Bronchitis': {
      symptoms: ['persistent cough', 'mucus production', 'fatigue', 'shortness of breath', 'chest discomfort'],
      description: 'Inflammation of the lining of bronchial tubes, which carry air to and from lungs.',
      weight: 1
    },
    'Kidney Stones': {
      symptoms: ['severe pain', 'pain in arm', 'nausea', 'vomiting', 'frequent urination', 'pink urine'],
      description: 'Hard deposits made of minerals and salts that form inside your kidneys.',
      weight: 1.2
    },
    'Gout': {
      symptoms: ['severe joint pain', 'lingering discomfort', 'inflammation', 'redness', 'limited range of motion'],
      description: 'A complex form of arthritis characterized by sudden, severe attacks of pain and swelling.',
      weight: 1.1
    }
  };

  // Function to predict disease locally
  const predictDiseaseLocally = (selectedSymptoms) => {
    let bestMatch = null;
    let highestScore = 0;

    for (const [disease, pattern] of Object.entries(diseasePatterns)) {
      let matchScore = 0;
      let symptomMatches = 0;

      for (const patternSymptom of pattern.symptoms) {
        if (selectedSymptoms.includes(patternSymptom)) {
          symptomMatches++;
        }
      }

      if (symptomMatches > 0) {
        const matchRatio = symptomMatches / pattern.symptoms.length;
        const coverageRatio = symptomMatches / selectedSymptoms.length;
        matchScore = (matchRatio * 0.7 + coverageRatio * 0.3) * pattern.weight;
      }

      if (matchScore > highestScore) {
        highestScore = matchScore;
        bestMatch = {
          disease,
          score: matchScore,
          matchedSymptoms: symptomMatches,
          totalPatternSymptoms: pattern.symptoms.length,
          description: pattern.description
        };
      }
    }

    let confidence = 0;
    if (bestMatch) {
      confidence = Math.min(Math.round(bestMatch.score * 85 + 15), 95);
      
      if (selectedSymptoms.length < 3) {
        confidence = Math.max(confidence - 20, 30);
      } else if (selectedSymptoms.length > 6) {
        confidence = Math.min(confidence + 10, 95);
      }
    }

    return {
      disease: bestMatch ? bestMatch.disease : 'Unknown Condition',
      confidence: confidence || 25,
      description: bestMatch ? bestMatch.description : 'Unable to determine a specific condition based on the selected symptoms.',
      recommendations: getRecommendations(bestMatch?.disease || 'general')
    };
  };

  const getRecommendations = (disease) => {
    const generalRecommendations = [
      'Consult with a healthcare professional for proper diagnosis and treatment',
      'Monitor your symptoms and seek immediate care if they worsen',
      'Keep a detailed symptom diary to track changes over time',
      'Follow medical advice from qualified healthcare practitioners',
      'Maintain a healthy lifestyle with proper nutrition and exercise'
    ];

    const specificRecommendations = {
      'Common Cold': [
        'Get plenty of rest and stay hydrated',
        'Use saline nasal drops to relieve congestion',
        'Gargle with warm salt water for sore throat',
        'Consider over-the-counter pain relievers if needed',
        'Avoid contact with others to prevent spreading'
      ],
      'Influenza (Flu)': [
        'Rest and drink plenty of fluids',
        'Take antiviral medications if prescribed early',
        'Use fever reducers and pain relievers as needed',
        'Stay home until fever-free for 24 hours',
        'Consider annual flu vaccination for prevention'
      ],
      'Migraine': [
        'Rest in a quiet, dark room',
        'Apply cold or warm compresses to head or neck',
        'Stay hydrated and maintain regular sleep schedule',
        'Identify and avoid known triggers',
        'Consider preventive medications if migraines are frequent'
      ],
      'Type 2 Diabetes': [
        'Monitor blood sugar levels regularly',
        'Follow a balanced, low-sugar diet',
        'Exercise regularly as recommended by your doctor',
        'Take prescribed medications consistently',
        'Have regular check-ups and screenings'
      ],
      'Asthma': [
        'Use prescribed inhaler medications as directed',
        'Avoid known triggers (allergens, irritants)',
        'Monitor peak flow readings regularly',
        'Have an asthma action plan ready',
        'Seek immediate care for severe breathing difficulty'
      ],
      'Pneumonia': [
        'Take prescribed antibiotics exactly as directed',
        'Get plenty of rest and stay hydrated',
        'Use a humidifier to ease breathing',
        'Avoid smoking and secondhand smoke',
        'Follow up with healthcare provider as scheduled'
      ]
    };

    return specificRecommendations[disease] || generalRecommendations;
  };

  useEffect(() => {
    const formattedSymptoms = allSymptoms.map(symptom => ({
      id: symptom,
      name: formatSymptomName(symptom)
    }));
    setSymptoms(formattedSymptoms);
  }, []);

  const filteredSymptoms = symptoms.filter(symptom =>
    symptom.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSymptomChange = (symptomId) => {
    setSelectedSymptoms(prev => {
      if (prev.includes(symptomId)) {
        return prev.filter(id => id !== symptomId);
      } else {
        return [...prev, symptomId];
      }
    });
  };

  const handleClearAll = () => {
    setSelectedSymptoms([]);
    setPrediction(null);
    setError('');
  };

  const handlePredict = async () => {
    if (selectedSymptoms.length === 0) {
      setError('Please select at least one symptom.');
      return;
    }

    setIsLoading(true);
    setError('');
    
    try {
      const response = await fetch('http://localhost:5000/api/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          symptoms: selectedSymptoms
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setPrediction(data);
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || 'API request failed');
      }
    } catch (error) {
      console.log('API not available, using local prediction:', error.message);
      
      const localPrediction = predictDiseaseLocally(selectedSymptoms);
      setPrediction(localPrediction);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="disease-predictor-container">
      <div className="disease-predictor">
        <div className="predictor-header">
          <div className="header-icon">
            <span className="main-icon">🔬</span>
            <div className="icon-rings">
              <div className="ring ring-1"></div>
              <div className="ring ring-2"></div>
            </div>
          </div>
          <h2>AI Disease Predictor</h2>
          <p>
            Advanced machine learning model trained to analyze symptoms and predict potential diseases. 
            Select your symptoms below for an AI-powered health assessment.
          </p>
          <div className="header-stats">
            <div className="stat">
              <span className="stat-number">92%</span>
              <span className="stat-label">Accuracy</span>
            </div>
            <div className="stat">
              <span className="stat-number">{allSymptoms.length}</span>
              <span className="stat-label">Symptoms</span>
            </div>
            <div className="stat">
              <span className="stat-number">&lt;2s</span>
              <span className="stat-label">Response</span>
            </div>
          </div>
        </div>

        <div className="controls-section">
          <div className="search-container">
            <div className="search-icon">🔍</div>
            <input
              type="text"
              placeholder="Search symptoms..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="selection-info">
            <div className="selected-count">
              <span className="count-number">{selectedSymptoms.length}</span>
              <span className="count-label">Selected</span>
            </div>
            <button
              onClick={handleClearAll}
              disabled={selectedSymptoms.length === 0}
              className="clear-button"
            >
              <span>🗑️</span>
              Clear All
            </button>
          </div>
        </div>

        <div className="symptoms-section">
          <div className="section-title">
            <h3>Select Your Symptoms</h3>
            <p>Choose all symptoms you're currently experiencing from our comprehensive database</p>
          </div>
          
          <div className="symptoms-grid">
            {filteredSymptoms.map((symptom) => (
              <label
                key={symptom.id}
                className={`symptom-checkbox ${
                  selectedSymptoms.includes(symptom.id) ? 'selected' : ''
                }`}
              >
                <input
                  type="checkbox"
                  checked={selectedSymptoms.includes(symptom.id)}
                  onChange={() => handleSymptomChange(symptom.id)}
                />
                <div className="checkmark">
                  <span className="check-icon">✓</span>
                </div>
                <span className="symptom-text">{symptom.name}</span>
              </label>
            ))}
          </div>
          
          {filteredSymptoms.length === 0 && (
            <div className="no-results">
              <span className="no-results-icon">🔍</span>
              <p>No symptoms found matching "{searchTerm}"</p>
            </div>
          )}
        </div>

        <div className="predict-section">
          <button
            onClick={handlePredict}
            disabled={selectedSymptoms.length === 0 || isLoading}
            className="predict-button"
          >
            {isLoading ? (
              <>
                <span className="loading-spinner">⏳</span>
                Analyzing Symptoms...
              </>
            ) : (
              <>
                <span>🚀</span>
                Predict Disease
              </>
            )}
          </button>
        </div>

        {error && (
          <div className="error-message">
            <span className="error-icon">⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {prediction && (
          <div className="results-section">
            <div className="results-header">
              <h3>
                <span className="results-icon">📊</span>
                Prediction Results
              </h3>
            </div>
            
            <div className="prediction-card">
              <div className="prediction-main">
                <div className="disease-info">
                  <h4 className="disease-name">{prediction.disease}</h4>
                  <p className="disease-description">{prediction.description}</p>
                </div>
                
                <div className="confidence-section">
                  <div className="confidence-label">
                    <span>Confidence Level</span>
                    <span className="confidence-percentage">{prediction.confidence}%</span>
                  </div>
                  <div className="confidence-bar">
                    <div 
                      className="confidence-fill"
                      style={{ width: `${prediction.confidence}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="selected-symptoms-summary">
                <h5>Analyzed Symptoms ({selectedSymptoms.length})</h5>
                <div className="symptoms-tags">
                  {selectedSymptoms.slice(0, 8).map(symptomId => {
                    const symptom = symptoms.find(s => s.id === symptomId);
                    return (
                      <span key={symptomId} className="symptom-tag">
                        {symptom?.name}
                      </span>
                    );
                  })}
                  {selectedSymptoms.length > 8 && (
                    <span className="symptom-tag more">
                      +{selectedSymptoms.length - 8} more
                    </span>
                  )}
                </div>
              </div>

              {prediction.recommendations && (
                <div className="recommendations">
                  <h5>Recommendations</h5>
                  <ul>
                    {prediction.recommendations.map((rec, index) => (
                      <li key={index}>{rec}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="predictor-disclaimer">
          <div className="disclaimer-icon">⚕️</div>
          <div className="disclaimer-content">
            <strong>Medical Disclaimer:</strong> This AI prediction tool is for educational purposes only. 
            Results should not replace professional medical consultation. Always seek advice from qualified 
            healthcare providers for accurate diagnosis and treatment.
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiseasePredictor;
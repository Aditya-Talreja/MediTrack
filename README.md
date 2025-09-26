# MediTrack Health Assistant Platform

A comprehensive full-stack web application that combines machine learning-powered disease prediction with an AI medical chatbot using Google's Gemini 2.0 model.

## Features

- **AI Disease Predictor**: Select from 170+ symptoms to get ML-powered disease predictions with confidence scores
- **Medical Chatbot**: Interactive chat with Google Gemini 2.0 for health-related questions and guidance
- **Responsive Dashboard**: Modern, mobile-friendly interface with animated components
- **Real-time Analysis**: Instant predictions with detailed recommendations and explanations
- **Comprehensive Symptom Database**: Extensive list of medical symptoms for accurate predictions

## Tech Stack

**Backend:**
- Python Flask API
- Machine Learning model (scikit-learn/pickle)
- Google Generative AI (Gemini 2.0)
- CORS support for cross-origin requests

**Frontend:**
- React.js with modern hooks
- CSS3 with animations and responsive design
- Axios for API communication
- Component-based architecture

## Project Structure

```
DISEASE-PREDICTOR/
├── backend/
│   ├── models/
│   │   └── disease_model.pkl        # Trained ML model
│   ├── app.py                       # Flask API server
│   ├── symptoms.py                  # Symptoms database (170 symptoms)
│   ├── test_model.py               # Model testing utilities
│   ├── requirements.txt            # Python dependencies
│   └── .env                        # Environment variables
├── frontend/
│   ├── public/
│   │   ├── data/
│   │   │   ├── disease_descriptions.xlsx
│   │   │   └── precautions.xlsx
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatBot.js          # Gemini AI chatbot
│   │   │   ├── ChatBot.css
│   │   │   ├── Dashboard.js        # Main dashboard
│   │   │   ├── Dashboard.css
│   │   │   ├── DiseasePredictor.js # ML prediction interface
│   │   │   └── DiseasePredictor.css
│   │   ├── App.js                  # Main React component
│   │   ├── App.css                 # Global styles
│   │   ├── index.js               # React entry point
│   │   └── index.css              # Base styles
│   ├── package.json               # Node.js dependencies
│   └── package-lock.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Python 3.8+ installed
- Node.js 14+ installed
- npm or yarn package manager

### Backend Setup

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd DISEASE-PREDICTOR
   ```

2. **Create virtual environment:**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up environment variables:**
   Create a `.env` file in the backend directory:
   ```env
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   ```

5. **Ensure model file exists:**
   Make sure `disease_model.pkl` is in the `backend/models/` directory

6. **Start the Flask server:**
   ```bash
   python app.py
   ```
   Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd ../frontend
   ```

2. **Install Node.js dependencies:**
   ```bash
   npm install
   ```

3. **Start the React application:**
   ```bash
   npm start
   ```
   Application will run on `http://localhost:3000`

## API Endpoints

- `GET /api/health` - System health check
- `GET /api/symptoms` - Retrieve all available symptoms
- `GET /api/diseases` - Get supported diseases list
- `POST /api/predict` - Predict disease from symptoms
- `POST /api/chat` - Chat with Gemini AI assistant

## Usage

### Disease Prediction
1. Navigate to the Disease Predictor tab
2. Search and select symptoms you're experiencing
3. Click "Predict Disease" for ML-powered analysis
4. View results with confidence scores and recommendations

### AI Chatbot
1. Navigate to the AI Chatbot tab
2. Ask health-related questions in natural language
3. Receive AI-powered responses with medical guidance
4. All responses include appropriate medical disclaimers

## Model Requirements

The machine learning model should:
- Accept input as numpy array of shape `(1, 170)`
- Provide `predict()` method returning disease names
- Optionally provide `predict_proba()` for confidence scores
- Be trained on the same 170 symptoms as defined in `symptoms.py`

## Configuration

### Gemini API Setup
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Add it to your `.env` file or update `app.py`

### Model Training
Your model should be trained on binary vectors where:
- Each position represents one of the 170 symptoms
- Value 1 = symptom present, 0 = symptom absent
- Output should be disease name as string

## Testing

### Backend Testing
```bash
cd backend
python test_model.py
```

### API Testing
```bash
# Health check
curl http://localhost:5000/api/health

# Test prediction
curl -X POST http://localhost:5000/api/predict \
  -H "Content-Type: application/json" \
  -d '{"symptoms": ["fever", "headache", "cough"]}'
```

## Deployment

### Backend (Production)
```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

### Frontend (Production)
```bash
npm run build
# Serve the build folder with your preferred web server
```

## Security Considerations

- Never commit API keys to version control
- Use environment variables for sensitive data
- Implement rate limiting for API endpoints
- Validate all user inputs
- Use HTTPS in production

## Medical Disclaimer

**IMPORTANT**: This application is for educational and informational purposes only. It is not intended to be a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of qualified healthcare providers with questions about medical conditions.

## Troubleshooting

### Common Issues

1. **Model not loading**: Ensure `disease_model.pkl` exists and is compatible
2. **Gemini API errors**: Check API key validity and quota limits
3. **CORS issues**: Verify backend CORS configuration
4. **Symptom mismatch**: Ensure model training data matches `symptoms.py`

### Debug Mode
Enable debug mode by setting `debug=True` in `app.py` for detailed error messages.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Google Generative AI for Gemini 2.0 API
- scikit-learn for machine learning capabilities
- React community for frontend framework
- Flask community for backend framework

---

**Built with ❤️ for healthcare education and awareness**
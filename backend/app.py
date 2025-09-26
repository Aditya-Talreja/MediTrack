from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np
import google.generativeai as genai
import os
from datetime import datetime
from symptoms import SYMPTOMS_LIST, format_symptom_display

app = Flask(__name__)
CORS(app, origins=["http://localhost:3000", "http://127.0.0.1:3000"])

# Configure Gemini API - Use environment variable for security
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "AIzaSyD0Ed7TKTp-iUwUfpqSkbsQhFdFGEpTUwA")
if GEMINI_API_KEY:
    try:
        genai.configure(api_key=GEMINI_API_KEY)
        model = genai.GenerativeModel('gemini-2.0-flash-exp')
        print("Gemini model initialized successfully!")
    except Exception as e:
        print(f"Error initializing Gemini model: {e}")
        model = None
else:
    model = None
    print("No Gemini API key provided")

# Load the trained model
disease_model = None
model_path = 'models/disease_model.pkl'
try:
    with open(model_path, 'rb') as file:
        disease_model = pickle.load(file)
    print("Disease prediction model loaded successfully!")
except FileNotFoundError:
    print(f"Model file not found at {model_path}")
except Exception as e:
    print(f"Error loading disease model: {e}")

# Disease information mapping
DISEASE_INFO = {
    'Common Cold': {
        'description': 'A viral upper respiratory tract infection causing inflammation of the nose and throat.',
        'recommendations': [
            'Get plenty of rest and stay hydrated',
            'Use saline nasal drops to relieve congestion',
            'Gargle with warm salt water for sore throat',
            'Consider over-the-counter pain relievers if needed',
            'Avoid contact with others to prevent spreading'
        ]
    },
    'Influenza': {
        'description': 'A viral infection that attacks your respiratory system - nose, throat and lungs.',
        'recommendations': [
            'Rest and drink plenty of fluids',
            'Take antiviral medications if prescribed early',
            'Use fever reducers and pain relievers as needed',
            'Stay home until fever-free for 24 hours',
            'Consider annual flu vaccination for prevention'
        ]
    },
    'Migraine': {
        'description': 'A neurological condition characterized by intense, debilitating headaches.',
        'recommendations': [
            'Rest in a quiet, dark room',
            'Apply cold or warm compresses to head or neck',
            'Stay hydrated and maintain regular sleep schedule',
            'Identify and avoid known triggers',
            'Consider preventive medications if migraines are frequent'
        ]
    },
    'Diabetes': {
        'description': 'A chronic condition affecting how your body processes blood sugar (glucose).',
        'recommendations': [
            'Monitor blood sugar levels regularly',
            'Follow a balanced, low-sugar diet',
            'Exercise regularly as recommended by your doctor',
            'Take prescribed medications consistently',
            'Have regular check-ups and screenings'
        ]
    },
    'Hypertension': {
        'description': 'High blood pressure - a condition where the force of blood against artery walls is too high.',
        'recommendations': [
            'Monitor blood pressure regularly',
            'Reduce sodium intake in your diet',
            'Exercise regularly and maintain healthy weight',
            'Limit alcohol consumption and avoid smoking',
            'Take prescribed blood pressure medications consistently'
        ]
    }
}

def get_disease_info(disease_name):
    """Get disease information with fallback for unknown diseases"""
    return DISEASE_INFO.get(disease_name, {
        'description': 'A medical condition requiring professional evaluation and diagnosis.',
        'recommendations': [
            'Consult with a healthcare professional for proper diagnosis and treatment',
            'Monitor your symptoms and seek immediate care if they worsen',
            'Keep a detailed symptom diary to track changes over time',
            'Follow medical advice from qualified healthcare practitioners',
            'Maintain a healthy lifestyle with proper nutrition and exercise'
        ]
    })

@app.route('/api/predict', methods=['POST'])
def predict_disease():
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'No data provided'}), 400
            
        selected_symptoms = data.get('symptoms', [])
        
        if not selected_symptoms:
            return jsonify({'error': 'No symptoms selected'}), 400
        
        if disease_model is None:
            return jsonify({'error': 'Disease prediction model not loaded'}), 500
            
        # Validate symptoms against our known symptoms list
        invalid_symptoms = [s for s in selected_symptoms if s not in SYMPTOMS_LIST]
        if invalid_symptoms:
            return jsonify({
                'error': f'Invalid symptoms: {invalid_symptoms}',
                'valid_symptoms': SYMPTOMS_LIST
            }), 400
        
        # Create symptom vector (1 if symptom present, 0 if not)
        symptom_vector = [1 if symptom in selected_symptoms else 0 for symptom in SYMPTOMS_LIST]
        
        # Convert to numpy array and reshape for single prediction
        input_data = np.array(symptom_vector).reshape(1, -1)
        
        # Get prediction
        prediction = disease_model.predict(input_data)[0]
        
        # Try to get prediction probabilities if available
        confidence = 75  # Default confidence
        try:
            if hasattr(disease_model, 'predict_proba'):
                probabilities = disease_model.predict_proba(input_data)[0]
                confidence = min(int(max(probabilities) * 100), 95)
            elif hasattr(disease_model, 'decision_function'):
                # For SVM models
                decision_scores = disease_model.decision_function(input_data)
                confidence = min(int(abs(max(decision_scores[0])) * 20 + 50), 95)
        except Exception as e:
            print(f"Error calculating confidence: {e}")
        
        # Adjust confidence based on number of symptoms
        if len(selected_symptoms) < 3:
            confidence = max(confidence - 20, 30)
        elif len(selected_symptoms) > 6:
            confidence = min(confidence + 10, 95)
        
        # Get disease information
        disease_info = get_disease_info(prediction)
        
        response_data = {
            'disease': str(prediction),
            'confidence': confidence,
            'description': disease_info['description'],
            'recommendations': disease_info['recommendations'],
            'selected_symptoms': [format_symptom_display(s) for s in selected_symptoms],
            'total_symptoms': len(selected_symptoms),
            'timestamp': datetime.now().isoformat()
        }
        
        return jsonify(response_data)
        
    except Exception as e:
        print(f"Prediction error: {e}")
        return jsonify({'error': f'Prediction failed: {str(e)}'}), 500

@app.route('/api/chat', methods=['POST'])
def chat_with_gemini():
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'No data provided'}), 400
            
        message = data.get('message', '').strip()
        
        if not message:
            return jsonify({'error': 'No message provided'}), 400
            
        if model is None:
            return jsonify({
                'error': 'Chat service not available - Gemini API not configured'
            }), 503
        
        # Create a comprehensive health-focused prompt with safety guidelines
        health_prompt = f"""You are a helpful medical information assistant. Please respond to the following health-related question.

IMPORTANT GUIDELINES:
1. Always emphasize that this is for informational purposes only
2. Strongly recommend consulting healthcare professionals for proper diagnosis and treatment
3. Do not provide specific medical diagnoses
4. Keep responses helpful, accurate, and easy to understand
5. If the question is about emergency symptoms, advise immediate medical attention
6. Avoid giving specific medication dosages or prescribing treatments

User question: {message}

Please provide a helpful, informative response while following the safety guidelines above."""
        
        try:
            response = model.generate_content(health_prompt)
            
            # Add safety disclaimer to response
            bot_response = response.text + "\n\n⚠️ This information is for educational purposes only. Please consult with a qualified healthcare professional for personalized medical advice."
            
            return jsonify({
                'response': bot_response,
                'timestamp': datetime.now().isoformat(),
                'status': 'success'
            })
            
        except Exception as api_error:
            print(f"Gemini API error: {api_error}")
            return jsonify({
                'error': 'AI service temporarily unavailable. Please try again later.',
                'timestamp': datetime.now().isoformat()
            }), 503
        
    except Exception as e:
        print(f"Chat error: {e}")
        return jsonify({
            'error': 'Chat service temporarily unavailable',
            'timestamp': datetime.now().isoformat()
        }), 500

@app.route('/api/symptoms', methods=['GET'])
def get_symptoms():
    """Return the list of all available symptoms with display formatting"""
    try:
        formatted_symptoms = [
            {
                'id': symptom,
                'name': format_symptom_display(symptom),
                'search_terms': symptom.replace('_', ' ').lower()
            }
            for symptom in SYMPTOMS_LIST
        ]
        
        return jsonify({
            'symptoms': formatted_symptoms,
            'total_count': len(SYMPTOMS_LIST),
            'status': 'success'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'services': {
            'disease_model': disease_model is not None,
            'gemini_chat': model is not None,
            'symptom_database': len(SYMPTOMS_LIST) > 0
        },
        'symptoms_count': len(SYMPTOMS_LIST),
        'timestamp': datetime.now().isoformat(),
        'version': '1.0.0'
    })

@app.route('/api/diseases', methods=['GET'])
def get_disease_info_endpoint():
    """Return information about supported diseases"""
    return jsonify({
        'diseases': list(DISEASE_INFO.keys()),
        'total_count': len(DISEASE_INFO),
        'status': 'success'
    })

@app.errorhandler(404)
def not_found(error):
    return jsonify({
        'error': 'Endpoint not found',
        'available_endpoints': [
            '/api/predict',
            '/api/chat',
            '/api/symptoms',
            '/api/health',
            '/api/diseases'
        ]
    }), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({
        'error': 'Internal server error',
        'timestamp': datetime.now().isoformat()
    }), 500

if __name__ == '__main__':
    print("="*50)
    print("🏥 Health Assistant Platform Backend")
    print("="*50)
    print(f"✅ Disease model loaded: {disease_model is not None}")
    print(f"✅ Gemini chat loaded: {model is not None}")
    print(f"✅ Available symptoms: {len(SYMPTOMS_LIST)}")
    print(f"✅ Supported diseases: {len(DISEASE_INFO)}")
    print("="*50)
    print("🚀 Starting server on http://localhost:5000")
    print("="*50)
    
    app.run(debug=True, host='0.0.0.0', port=5000)
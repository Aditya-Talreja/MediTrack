import pickle
import numpy as np
import os

# --- Configuration ---
MODEL_PATH = os.path.join('models', 'disease_model.pkl')
NUM_SYMPTOMS = 170 # As specified in your README

# --- Main Test Function ---
def test_model():
    """
    Loads the model and performs a test prediction.
    """
    print("--- Testing Disease Predictor Model ---")

    # 1. Check if model file exists
    if not os.path.exists(MODEL_PATH):
        print(f"ERROR: Model file not found at '{MODEL_PATH}'")
        print("Please make sure you have downloaded 'disease_model.pkl' and placed it in the 'backend/models/' directory.")
        return

    # 2. Load the model from the pickle file
    try:
        with open(MODEL_PATH, 'rb') as f:
            model = pickle.load(f)
        print(f"✅ Model loaded successfully from '{MODEL_PATH}'")
    except Exception as e:
        print(f"❌ Error loading model: {e}")
        return

    # 3. Create a sample symptom vector for testing
    # This creates a NumPy array of shape (1, 170) with a few '1's
    print("\nCreating a sample symptom vector for prediction...")
    sample_symptoms = np.zeros((1, NUM_SYMPTOMS))
    symptoms_to_activate = [10, 55, 120] # Example indices for symptoms
    for i in symptoms_to_activate:
      sample_symptoms[0, i] = 1
    print(f"Sample input shape: {sample_symptoms.shape}")


    # 4. Make a prediction
    try:
        prediction = model.predict(sample_symptoms)
        print(f"✅ Prediction successful.")
        print(f"   - Predicted Disease: '{prediction[0]}'")

        # 5. Check for predict_proba (optional confidence score)
        if hasattr(model, 'predict_proba'):
            probabilities = model.predict_proba(sample_symptoms)
            confidence = np.max(probabilities) * 100
            print(f"   - Confidence Score: {confidence:.2f}%")
        else:
            print("   - (Note: `predict_proba` method not found in the model)")

    except Exception as e:
        print(f"❌ Error during prediction: {e}")
        print("   - Please ensure your model expects a NumPy array of shape (1, 170).")

    print("\n--- Test Complete ---")


if __name__ == "__main__":
    test_model()
# List of symptoms for disease prediction
# Updated to match your Excel dataset format (no underscores)
import numpy as np

SYMPTOMS_LIST = [
    "abdominal pain",
    "anemia", 
    "anxiety",
    "aura",
    "back pain",
    "belching",
    "bladder issues",
    "bleeding gums",
    "bleeding mole",
    "blisters",
    "bloating",
    "blood in stool",
    "blueness of lips",
    "blurred vision",
    "body aches",
    "bone fractures",
    "bone pain",
    "bowel issues",
    "breathing difficulty",
    "breathlessness",
    "brittle nails",
    "burning",
    "burning in stomach",
    "butterfly shaped rash",
    "change in bowel habits",
    "change in existing mole",
    "changes in mood",
    "chest discomfort",
    "chest pain",
    "chest tightness",
    "chills",
    "cold hands and feet",
    "confusion",
    "congestion",
    "constipation",
    "cough",
    "coughing",
    "coughing up blood",
    "cracked skin",
    "dark urine",
    "deja vu",
    "dementia",
    "depression",
    "diarrhea",
    "difficulty balancing",
    "difficulty performing familiar tasks",
    "difficulty sleeping",
    "difficulty speaking",
    "difficulty swallowing",
    "difficulty thinking",
    "difficulty walking",
    "dizziness",
    "double vision",
    "dry skin",
    "easy bruising",
    "fatigue",
    "fear",
    "fever",
    "foul smelling urine",
    "frequent infections",
    "frequent respiratory infections",
    "frequent urination",
    "fullness",
    "gas",
    "hair loss",
    "hard lumps",
    "headache",
    "heart palpitations",
    "heartburn",
    "hiccups",
    "hoarseness",
    "hunger",
    "impaired posture",
    "inability to defecate",
    "increased mucus production",
    "increased thirst",
    "irregular heartbeat",
    "irritability",
    "itching",
    "jaundice",
    "jaw pain",
    "jerking movements",
    "joint deformity",
    "joint pain",
    "limited range of motion",
    "lingering discomfort",
    "loss of appetite",
    "loss of automatic movements",
    "loss of awareness",
    "loss of balance",
    "loss of height",
    "loss of smell",
    "loss of taste",
    "lump or swelling",
    "memory loss",
    "mild fever",
    "misplacing things",
    "morning stiffness",
    "mouth sores",
    "mouth ulcers",
    "mucus in stool",
    "mucus production",
    "muscle aches",
    "muscle pain",
    "muscle weakness",
    "nausea",
    "neck pain",
    "neck stiffness",
    "new mole",
    "night sweats",
    "nosebleeds",
    "numbness",
    "oozing",
    "pain during urination",
    "pain in arm",
    "pale skin",
    "palpitations",
    "paralysis",
    "persistent cough",
    "persistent pain",
    "pigment spread",
    "pink urine",
    "pneumonia",
    "poor judgment",
    "problems with words",
    "rapid pulse",
    "rash",
    "receding gums",
    "red patches",
    "redness",
    "redness in joints",
    "reduced appetite",
    "runny nose",
    "seizures",
    "sensitivity to light",
    "sensitivity to sound",
    "severe headache",
    "severe joint pain",
    "severe pain",
    "shortness of breath",
    "skin changes",
    "skin infections",
    "slight fever",
    "slow healing wounds",
    "slow movement",
    "sneezing",
    "sore that doesnt heal",
    "sore throat",
    "soreness",
    "speech changes",
    "speech problems",
    "staring spells",
    "stiff joints",
    "stiff muscles",
    "stiffness",
    "stooped posture",
    "sudden numbness",
    "sweating",
    "swelling",
    "swelling in ankles",
    "swelling in legs",
    "swollen joints",
    "swollen lymph nodes",
    "temporary confusion",
    "tender abdomen",
    "tenderness",
    "thickened nails",
    "thickened skin",
    "throbbing pain",
    "tingling",
    "tingling in extremities",
    "tophi",
    "tremor",
    "trouble understanding visual images",
    "unconsciousness",
    "unexplained bleeding",
    "unexplained fevers",
    "unexplained weight loss",
    "unintended weight loss",
    "urgency to defecate",
    "vision problems",
    "vomiting",
    "warmth in joint",
    "weak grip",
    "weakness",
    "weight loss",
    "wheezing",
    "withdrawal from work",
    "writing changes"
]

# Total symptoms count for validation
TOTAL_SYMPTOMS = len(SYMPTOMS_LIST)

print(f"Total symptoms loaded: {TOTAL_SYMPTOMS}")

# Helper function to create binary vector for model prediction
def create_symptom_vector(selected_symptoms, symptoms_list=SYMPTOMS_LIST):
    """
    Create binary vector for model prediction
    selected_symptoms: list of symptom names (with or without underscores)
    Returns: numpy array of 0s and 1s
    """
    import numpy as np
    
    # Normalize selected symptoms to match dataset format (spaces)
    normalized_selected = []
    for symptom in selected_symptoms:
        # Convert underscore format to space format if needed
        normalized = symptom.replace('_', ' ')
        normalized_selected.append(normalized)
    
    # Create binary vector
    binary_vector = []
    for symptom in symptoms_list:
        if symptom in normalized_selected:
            binary_vector.append(1)
        else:
            binary_vector.append(0)
    
    return np.array(binary_vector).reshape(1, -1)

# Helper function to validate symptom exists in our list
def validate_symptom(symptom_name):
    """Check if symptom exists in our symptoms list"""
    normalized = symptom_name.replace('_', ' ').lower()
    return normalized in [s.lower() for s in SYMPTOMS_LIST]

# Helper function to convert between formats
def underscore_to_space(symptom_name):
    """Convert 'abdominal_pain' to 'abdominal pain'"""
    return symptom_name.replace('_', ' ')

def space_to_underscore(symptom_name):
    """Convert 'abdominal pain' to 'abdominal_pain'"""
    return symptom_name.replace(' ', '_')

def normalize_symptom(symptom_display_name):
    """Convert display format back to model format (spaces)"""
    return symptom_display_name.lower().replace('_', ' ')

def format_symptom_display(symptom_model_name):
    """Convert model format to display format 'Abdominal Pain'"""
    # Handle both underscore and space formats
    normalized = symptom_model_name.replace('_', ' ')
    return normalized.title()

# Function to get symptom index for debugging
def get_symptom_index(symptom_name):
    """Get the index of a symptom in the symptoms list"""
    normalized = symptom_name.replace('_', ' ')
    try:
        return SYMPTOMS_LIST.index(normalized)
    except ValueError:
        return -1

# Debug function to print binary vector
def debug_symptom_vector(selected_symptoms):
    """Print the binary vector for debugging"""
    print(f"\nSelected symptoms: {selected_symptoms}")
    vector = create_symptom_vector(selected_symptoms)
    print(f"Binary vector shape: {vector.shape}")
    print(f"Binary vector: {vector[0]}")
    print(f"Sum (total symptoms selected): {vector[0].sum()}")
    
    # Show which symptoms are marked as 1
    active_indices = np.where(vector[0] == 1)[0]
    print(f"Active symptoms at indices: {active_indices.tolist()}")
    for idx in active_indices:
        print(f"  Index {idx}: {SYMPTOMS_LIST[idx]}")

if __name__ == "__main__":
    # Test the functions
    test_symptoms = ["fever", "headache", "body_aches"]  # Mix of formats
    debug_symptom_vector(test_symptoms)
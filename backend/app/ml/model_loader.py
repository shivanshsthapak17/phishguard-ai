"""
Model Loader.

Loads the trained ML model and vectorizer into memory.
"""

from pathlib import Path
import joblib


BASE_DIR = Path(__file__).resolve().parent
TRAINED_DIR = BASE_DIR / "trained"

MODEL_PATH = TRAINED_DIR / "model.pkl"
VECTORIZER_PATH = TRAINED_DIR / "vectorizer.pkl"


class ModelLoader:
    model = None
    vectorizer = None

    @classmethod
    def load(cls):
        if cls.model is None:
            cls.model = joblib.load(MODEL_PATH)

        if cls.vectorizer is None:
            cls.vectorizer = joblib.load(VECTORIZER_PATH)

    @classmethod
    def get_model(cls):
        if cls.model is None:
            cls.load()
        return cls.model

    @classmethod
    def get_vectorizer(cls):
        if cls.vectorizer is None:
            cls.load()
        return cls.vectorizer
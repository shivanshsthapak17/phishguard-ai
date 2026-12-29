from app.ml.model_loader import ModelLoader
from app.ml.preprocessing import transform_text


class MLService:

    @staticmethod
    def predict(text: str):

        model = ModelLoader.get_model()
        vectorizer = ModelLoader.get_vectorizer()

        processed_text = transform_text(text)

        vector = vectorizer.transform([processed_text])

        prediction = model.predict(vector)[0]

        probability = model.predict_proba(vector)[0]

        confidence = round(float(max(probability)) * 100, 2)

        return prediction, confidence
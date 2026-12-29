class AdvisorService:

    @staticmethod
    def generate(
        prediction: str,
        confidence: float,
        risk_factors: list,
    ):

        if prediction.lower() == "safe":

            return {

                "risk_level": "Low",

                "recommendation": [

                    "No major phishing indicators detected.",
                    "Continue exercising normal caution."

                ]

            }

        recommendations = []

        if "HTTP" in " ".join(risk_factors):
            recommendations.append(
                "Avoid submitting sensitive information over HTTP."
            )

        if "Suspicious" in " ".join(risk_factors):
            recommendations.append(
                "Verify the website through an official source."
            )

        recommendations.append(
            "Do not click unknown links."
        )

        recommendations.append(
            "Report suspicious messages to your security team."
        )

        return {

            "risk_level": (

                "Critical"

                if confidence >= 95

                else "High"

                if confidence >= 80

                else "Medium"

            ),

            "recommendation": recommendations,

        }
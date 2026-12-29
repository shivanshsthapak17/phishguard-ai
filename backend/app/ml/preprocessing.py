import re
import string

from nltk.corpus import stopwords
from nltk.stem.porter import PorterStemmer
from nltk.tokenize import wordpunct_tokenize

ps = PorterStemmer()


def transform_text(text: str) -> str:
    """Clean text without requiring downloaded NLTK data at runtime."""
    try:
        english_stopwords = set(stopwords.words("english"))
    except LookupError:
        english_stopwords = set()
    words = [word.lower() for word in wordpunct_tokenize(text)]
    words = [word for word in words if word.isalnum() and word not in english_stopwords]
    words = [word for word in words if word not in string.punctuation]
    return " ".join(ps.stem(word) for word in words)

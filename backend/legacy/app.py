import streamlit as st
import pickle
import nltk
import string
import pandas as pd
import plotly.express as px
import re

from nltk.corpus import stopwords
from nltk.stem.porter import PorterStemmer

# ---------------- PAGE CONFIG ----------------

st.set_page_config(
    page_title="Spam Classifier",
    page_icon="📧",
    layout="wide"
)

# ---------------- LOAD MODEL ----------------

tfidf = pickle.load(open('vectorizer.pkl', 'rb'))
model = pickle.load(open('model.pkl', 'rb'))

# ---------------- NLTK ----------------

ps = PorterStemmer()

# ---------------- HISTORY ----------------

if 'history' not in st.session_state:
    st.session_state.history = []

# ---------------- PREPROCESS FUNCTION ----------------

def transform_text(text):

    text = text.lower()

    words = nltk.word_tokenize(text)

    y = []

    for word in words:
        if word.isalnum():
            y.append(word)

    words = y[:]
    y.clear()

    for word in words:
        if word not in stopwords.words('english') and word not in string.punctuation:
            y.append(word)

    words = y[:]
    y.clear()

    for word in words:
        y.append(ps.stem(word))

    return " ".join(y)

# ---------------- CSS ----------------

st.markdown("""
<style>

.stApp {
    background: linear-gradient(135deg,#0f172a,#111827,#1e293b);
    color: white;
}

.title {
    text-align: center;
    font-size: 55px;
    font-weight: bold;
    color: white;
}

.subtitle {
    text-align: center;
    color: #cbd5e1;
    margin-bottom: 30px;
}

.box {
    background: rgba(255,255,255,0.08);
    padding: 25px;
    border-radius: 20px;
}

div.stButton > button {
    width: 100%;
    border-radius: 12px;
    height: 3em;
    border: none;
    background: linear-gradient(90deg,#2563eb,#7c3aed);
    color: white;
    font-size: 18px;
    font-weight: bold;
}

.result-spam {
    background: rgba(239,68,68,0.2);
    padding: 20px;
    border-radius: 15px;
    text-align: center;
    font-size: 28px;
    color: #f87171;
    margin-top: 20px;
}

.result-safe {
    background: rgba(34,197,94,0.2);
    padding: 20px;
    border-radius: 15px;
    text-align: center;
    font-size: 28px;
    color: #4ade80;
    margin-top: 20px;
}

</style>
""", unsafe_allow_html=True)

# ---------------- SIDEBAR ----------------

page = st.sidebar.selectbox(
    "Navigation",
    [
        "Spam Classifier",
        "Analytics",
        "History"
    ]
)

# ---------------- PAGE 1 ----------------
# phishing detection

phishing_keywords = [

    "bank",
    "verify",
    "password",
    "urgent",
    "click",
    "login",
    "otp",
    "suspended",
    "account"

]

def detect_phishing(text):

    text = text.lower()

    score = 0

    for word in phishing_keywords:

        if word in text:
            score += 1

    return score

# explanation system

def explain_prediction(text):

    reasons = []

    spam_words = [

        "free",
        "winner",
        "offer",
        "money"

    ]

    for word in spam_words:

        if word in text.lower():

            reasons.append(
                f"Suspicious keyword detected: {word}"
            )

    return reasons

# fake link detection

def detect_links(text):

    url_pattern = r'https?://\\S+|www\\.\\S+'

    urls = re.findall(url_pattern, text)

    return urls

# suspicious domain detection

suspicious_domains = [

    ".xyz",
    ".tk",
    ".ru",
    "amaz0n",
    "paypa1",
    "secure-login"

]

def detect_suspicious_links(urls):

    risky = set()

    for url in urls:

        for word in suspicious_domains:

            if word in url.lower():

                risky.add(url)

    return list(risky)

# ---------------- LINK DETECTION ----------------

def detect_links(text):

    url_pattern = r'https?://\S+|www\.\S+'

    urls = re.findall(url_pattern, text)

    return urls

# suspicious domains

suspicious_domains = [

    ".xyz",
    ".tk",
    ".ru",
    "amaz0n",
    "paypa1",
    "secure-login"

]

def detect_suspicious_links(urls):

    risky = []

    for url in urls:

        for word in suspicious_domains:

            if word in url.lower():

                risky.append(url)

    return risky

if page == "Spam Classifier":
    

    st.markdown(
        '<div class="title">📧 AI Spam Classifier</div>',
        unsafe_allow_html=True
    )

    st.markdown(
        '<div class="subtitle">Modern NLP + Machine Learning Spam Detection</div>',
        unsafe_allow_html=True
    )

    st.markdown('<div class="box">', unsafe_allow_html=True)

    input_sms = st.text_area(
        "Enter Message",
        placeholder="Type your message here..."
    )

    predict = st.button("Analyze Message")

    st.markdown('</div>', unsafe_allow_html=True)

    if predict:

        transformed_sms = transform_text(input_sms)

        vector_input = tfidf.transform([transformed_sms])

        result = model.predict(vector_input)[0]

        probability = model.predict_proba(vector_input)[0]

        spam_probability = round(probability[1] * 100, 2)

        if result == 1:

            st.markdown(
                '<div class="result-spam">🚨 Spam Message Detected</div>',
                unsafe_allow_html=True
            )

        else:

            st.markdown(
                '<div class="result-safe">✅ Safe Message</div>',
                unsafe_allow_html=True
            )

        st.progress(int(spam_probability))

        st.write(f"### Spam Probability: {spam_probability}%")

        # phishing detection
score = detect_phishing(input_sms)

if score >= 3:
    st.error("⚠️ High Phishing Risk")

    # suspicious link detection

urls = detect_links(input_sms)

risky_links = detect_suspicious_links(urls)

if len(risky_links) > 0:

    st.warning("⚠️ Suspicious Link Detected")

    st.write("Detected suspicious links:")

    for link in risky_links:
        st.write("-", link)

# link detection

urls = detect_links(input_sms)

risky_links = detect_suspicious_links(urls)

if len(risky_links) > 0:

    st.warning("⚠️ Suspicious Link Detected")

    st.write("Detected Links:")

    for link in risky_links:
        st.write("-", link)

# AI explanation system
reasons = explain_prediction(input_sms)

if len(reasons) > 0:

    st.write("### Why this message was flagged:")

    for reason in reasons:
        st.write("-", reason)

        st.session_state.history.append({
            'Message': input_sms,
            'Prediction': 'Spam' if result == 1 else 'Safe',
            'Probability': spam_probability
        })

# ---------------- PAGE 2 ----------------

elif page == "Analytics":

    st.title("📊 Analytics Dashboard")

    total = len(st.session_state.history)

    spam = len([
        x for x in st.session_state.history
        if x['Prediction'] == 'Spam'
    ])

    safe = total - spam

    col1, col2, col3 = st.columns(3)

    col1.metric("Total Predictions", total)
    col2.metric("Spam Messages", spam)
    col3.metric("Safe Messages", safe)

    if total > 0:

        chart_data = pd.DataFrame({
            'Type': ['Spam', 'Safe'],
            'Count': [spam, safe]
        })

        fig = px.pie(
            chart_data,
            names='Type',
            values='Count',
            title='Spam vs Safe Messages'
        )

        st.plotly_chart(fig, use_container_width=True)

# ---------------- PAGE 3 ----------------

elif page == "History":

    st.title("🕘 Prediction History")

    if len(st.session_state.history) == 0:

        st.info("No predictions yet")

    else:

        history_df = pd.DataFrame(st.session_state.history)

        st.dataframe(history_df, use_container_width=True)


        # To tun the application 
        # Run this in terminal:-streamlit run app.py
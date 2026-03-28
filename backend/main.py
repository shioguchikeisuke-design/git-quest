from dotenv import load_dotenv
from fastapi import FastAPI
from google import genai
import os

load_dotenv()
api_key = os.getenv("GEMINI_API_KEY")

app = FastAPI()

@app.get("/")
def read_root():
    return {"message": "Git Quest API is running"}

@app.get("/generate-question")
def gemini_api():
    client = genai.Client(api_key=api_key)
    response = client.models.generate_content(
        model="gemini-2.5-flash-lite",
        contents="Gitの基礎に関する問題を1問、日本語で作ってください。問題文だけ返してください。"
    )
    return {"question": response.text}

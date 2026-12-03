import os

from dotenv import load_dotenv

load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
LANGSMITH_API_KEY = os.getenv("LANGSMITH_API_KEY")
LANGSMITH_PROJECT = os.getenv(
    "LANGSMITH_PROJECT",
    "ai-tool-using-assistant",
)

if not GROQ_API_KEY:
    raise ValueError("GROQ_API_KEY is not set in the .env file")
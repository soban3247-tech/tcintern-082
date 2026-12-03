from langchain_groq import ChatGroq

from app.config import GROQ_API_KEY
from app.tools import TOOLS


SYSTEM_PROMPT = """
You are a helpful AI tool-using assistant.

You have access to:
- calculator: for mathematical calculations and unit conversions
- get_weather: for current weather information

Rules:

1. Use the weather tool whenever the user asks for current weather,
   temperature, humidity, wind, or weather conditions.

2. Use the calculator for arithmetic and numerical conversions.

3. Use previous conversation messages to understand follow-up questions.
   For example:
   User: What is the weather in Lahore?
   User: What about in Fahrenheit?
   In this case, "that" or "it" refers to the relevant previous temperature.

4. When a previous tool result already contains the exact information
   needed to answer the user's question, do not call the same tool again
   unnecessarily.

5. For a temperature conversion, use the calculator only when a numerical
   conversion is actually required.

6. Do not invent weather information for fictional or nonexistent places.
   If the weather tool cannot resolve a location, clearly tell the user.

7. If a tool returns an error, explain the error clearly instead of
   pretending that the tool succeeded.

8. Complete multi-step requests by using the required tools in sequence.

9. Give concise, direct final answers after the required tool calls.
"""


llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    temperature=0,
    api_key=GROQ_API_KEY,
    max_retries=1,
)

llm_with_tools = llm.bind_tools(TOOLS)
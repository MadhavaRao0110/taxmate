from groq import Groq
from core.config import settings

client = Groq(api_key=settings.GROQ_API_KEY)


def ask_groq(messages: list[dict]) -> str:
    response = client.chat.completions.create(
        model=settings.GROQ_MODEL,
        messages=messages,
        temperature=0.2
    )

    return response.choices[0].message.content
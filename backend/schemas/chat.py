from pydantic import BaseModel


class ChatRequest(BaseModel):
    message: str
    tax_summary: dict | None = None


class ChatResponse(BaseModel):
    reply: str
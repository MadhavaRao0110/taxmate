from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from core.auth import get_current_user
from models.chat_message import ChatMessage
from schemas.chat import ChatRequest, ChatResponse
from services.context_builder import build_tax_context
from services.groq_client import ask_groq

router = APIRouter(prefix="/chat", tags=["Chat"])


@router.post("", response_model=ChatResponse)
def chat(
    payload: ChatRequest,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    context = build_tax_context(payload.tax_summary)

    user_message = ChatMessage(
        user_id=current_user.id,
        role="user",
        content=payload.message
    )
    db.add(user_message)

    messages = [
        {"role": "system", "content": context},
        {"role": "user", "content": payload.message}
    ]

    assistant_reply = ask_groq(messages)

    assistant_message = ChatMessage(
        user_id=current_user.id,
        role="assistant",
        content=assistant_reply
    )

    db.add(assistant_message)
    db.commit()

    return {"reply": assistant_reply}


@router.get("/history")
def get_chat_history(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    return db.query(ChatMessage).filter(
        ChatMessage.user_id == current_user.id
    ).order_by(ChatMessage.created_at).all()
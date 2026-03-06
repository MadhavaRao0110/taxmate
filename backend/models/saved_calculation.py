from sqlalchemy import Column, Integer, String, TIMESTAMP, ForeignKey
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.sql import func
from database import Base


class SavedCalculation(Base):
    __tablename__ = "saved_calculations"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    name = Column(String, nullable=False)
    financial_year = Column(String, nullable=False)
    input_data = Column(JSONB, nullable=False)
    old_regime_result = Column(JSONB, nullable=False)
    new_regime_result = Column(JSONB, nullable=False)
    recommended = Column(String, nullable=False)
    created_at = Column(TIMESTAMP, server_default=func.now())
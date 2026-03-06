from pydantic import BaseModel
from typing import Dict, Any


class SavedCalcIn(BaseModel):
    name: str
    financial_year: str
    input_data: Dict[str, Any]
    old_regime_result: Dict[str, Any]
    new_regime_result: Dict[str, Any]
    recommended: str


class SavedCalcOut(BaseModel):
    id: int
    name: str
    financial_year: str
    input_data: Dict[str, Any]
    old_regime_result: Dict[str, Any]
    new_regime_result: Dict[str, Any]
    recommended: str

    class Config:
        from_attributes = True
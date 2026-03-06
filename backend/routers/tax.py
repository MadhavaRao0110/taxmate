from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from core.auth import get_current_user
from schemas.tax import (
    TaxCalculationRequest,
    TaxCalculationResponse,
    TaxConfigResponse
)
from services.tax_engine import calculate_tax
from services.tax_config import TAX_CONFIG, CURRENT_FY

router = APIRouter(prefix="/tax", tags=["Tax"])


@router.get("/config", response_model=TaxConfigResponse)
def get_tax_config():
    return {
        "financial_year": CURRENT_FY,
        "config": TAX_CONFIG[CURRENT_FY]
    }


@router.post("/calculate", response_model=TaxCalculationResponse)
def calculate(
    payload: TaxCalculationRequest,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    old_result = calculate_tax(
        payload.income,
        payload.deductions,
        regime="old",
        fy=CURRENT_FY
    )

    new_result = calculate_tax(
        payload.income,
        payload.deductions,
        regime="new",
        fy=CURRENT_FY
    )

    recommended = (
        "old"
        if old_result["total_tax"] < new_result["total_tax"]
        else "new"
    )

    return {
        "old_regime": old_result,
        "new_regime": new_result,
        "recommended": recommended
    }
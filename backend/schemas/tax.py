from pydantic import BaseModel
from typing import Dict, Any


class IncomeInput(BaseModel):
    basic: float
    hra_received: float
    special_allowance: float
    lta: float
    bonus: float
    freelance: float
    rental: float
    other_income: float


class DeductionsInput(BaseModel):
    sec_80c: float = 0
    nps_80ccd1b: float = 0
    health_ins_self: float = 0
    health_ins_parents: float = 0
    parents_senior: bool = False
    education_loan_interest: float = 0
    donations_80g: float = 0
    home_loan_interest: float = 0
    lta_claimed: float = 0
    rent_paid: float = 0
    is_metro: bool = False


class TaxCalculationRequest(BaseModel):
    income: IncomeInput
    deductions: DeductionsInput


class TaxCalculationResponse(BaseModel):
    old_regime: dict
    new_regime: dict
    recommended: str


class TaxConfigResponse(BaseModel):
    financial_year: str
    config: Dict[str, Any]
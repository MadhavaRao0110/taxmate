from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from core.auth import get_current_user
from models.saved_calculation import SavedCalculation
from schemas.calculation import SavedCalcIn, SavedCalcOut

router = APIRouter(prefix="/calculations", tags=["Saved Calculations"])


@router.get("", response_model=list[SavedCalcOut])
def get_all_calculations(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    return db.query(SavedCalculation).filter(
        SavedCalculation.user_id == current_user.id
    ).all()


@router.post("", response_model=SavedCalcOut)
def save_calculation(
    payload: SavedCalcIn,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    new_calc = SavedCalculation(
        user_id=current_user.id,
        name=payload.name,
        financial_year=payload.financial_year,
        input_data=payload.input_data,
        old_regime_result=payload.old_regime_result,
        new_regime_result=payload.new_regime_result,
        recommended=payload.recommended
    )

    db.add(new_calc)
    db.commit()
    db.refresh(new_calc)

    return new_calc


@router.get("/{calc_id}", response_model=SavedCalcOut)
def get_one_calculation(
    calc_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    calc = db.query(SavedCalculation).filter(
        SavedCalculation.id == calc_id,
        SavedCalculation.user_id == current_user.id
    ).first()

    if not calc:
        raise HTTPException(status_code=404, detail="Calculation not found")

    return calc


@router.delete("/{calc_id}")
def delete_calculation(
    calc_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    calc = db.query(SavedCalculation).filter(
        SavedCalculation.id == calc_id,
        SavedCalculation.user_id == current_user.id
    ).first()

    if not calc:
        raise HTTPException(status_code=404, detail="Calculation not found")

    db.delete(calc)
    db.commit()

    return {"message": "Calculation deleted successfully"}
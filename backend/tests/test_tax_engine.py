import pytest
from types import SimpleNamespace
from services.tax_engine import calculate_tax


def make_income(gross_salary):
    return SimpleNamespace(
        basic=gross_salary,
        special_allowance=0,
        bonus=0,
        lta=0,
        hra_received=0,
        freelance=0,
        rental=0,
        other_income=0
    )


def make_deductions():
    return SimpleNamespace(
        sec_80c=0,
        nps_80ccd1b=0,
        health_ins_self=0,
        health_ins_parents=0,
        parents_senior=False,
        education_loan_interest=0,
        donations_80g=0,
        home_loan_interest=0,
        lta_claimed=0,
        rent_paid=0,
        is_metro=False
    )


def test_scenario_a_new_regime_8_lakh():
    income = make_income(800000)
    deductions = make_deductions()
    result = calculate_tax(income, deductions, regime="new")
    assert result["total_tax"] == 0


def test_scenario_b_new_regime_1275000():
    income = make_income(1275000)
    deductions = make_deductions()
    result = calculate_tax(income, deductions, regime="new")
    assert result["total_tax"] == 0


def test_scenario_c_compare_regimes():
    income = make_income(1500000)

    deductions = make_deductions()
    deductions.sec_80c = 150000
    deductions.home_loan_interest = 200000

    old_result = calculate_tax(income, deductions, regime="old")
    new_result = calculate_tax(income, deductions, regime="new")

    assert old_result["total_tax"] > 0
    assert new_result["total_tax"] > 0
    assert isinstance(old_result["total_tax"], float)
    assert isinstance(new_result["total_tax"], float)
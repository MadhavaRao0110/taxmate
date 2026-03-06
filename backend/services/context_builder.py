from services.tax_config import TAX_CONFIG, CURRENT_FY


def build_tax_context(user_summary: dict | None = None) -> str:
    config = TAX_CONFIG[CURRENT_FY]

    context = f"""
You are a professional Indian tax advisor.

Financial Year: {CURRENT_FY}

New Regime Slabs:
{config["new_regime_slabs"]}

Old Regime Slabs:
{config["old_regime_slabs"]}

Standard Deduction:
New Regime: {config["standard_deduction_new"]}
Old Regime: {config["standard_deduction_old"]}

Rebate Rules:
New Regime Rebate Limit: {config["new_regime_rebate_limit"]}
Old Regime Rebate Limit: {config["old_regime_rebate_limit"]}

Health & Education Cess: {config["health_education_cess"] * 100}%

"""

    if user_summary:
        context += f"\nUser Tax Summary:\n{user_summary}\n"

    return context
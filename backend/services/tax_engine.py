from services.tax_config import TAX_CONFIG


def compute_slab_tax(taxable_income, slabs):
    tax = 0
    prev_limit = 0
    for limit, rate in slabs:
        if taxable_income <= prev_limit:
            break
        taxable_in_slab = min(taxable_income, limit) - prev_limit
        tax += taxable_in_slab * rate
        prev_limit = limit
    return tax


def compute_hra_exemption(basic, hra_received, rent_paid, is_metro):
    metro_pct = 0.50 if is_metro else 0.40
    exemption = min(
        hra_received,
        basic * metro_pct,
        max(rent_paid - 0.10 * basic, 0)
    )
    return max(exemption, 0)


def apply_rebate(tax, taxable_income, regime, config):
    if regime == "new":
        if taxable_income <= config["new_regime_rebate_limit"]:
            return 0
    else:
        if taxable_income <= config["old_regime_rebate_limit"]:
            rebate = min(tax, config["old_regime_rebate_amount"])
            return max(tax - rebate, 0)
    return tax


def compute_surcharge(taxable_income, tax, surcharge_config, regime):
    rate = 0
    for threshold, s_rate in surcharge_config:
        if taxable_income > threshold:
            rate = s_rate
    if regime == "new":
        rate = min(rate, 0.25)
    return tax * rate


def calculate_tax(income_data, deductions, regime, fy="2025-26"):
    config = TAX_CONFIG[fy]

    # Step 1: Salary Income
    salary = (
        income_data.basic +
        income_data.special_allowance +
        income_data.bonus +
        income_data.lta
    )

    # Step 2: Other Income
    other = (
        income_data.freelance +
        (income_data.rental * 0.70) +
        income_data.other_income
    )

    gross_income = salary + income_data.hra_received + other

    # Step 3: Apply Deductions
    if regime == "new":

        # ✅ Standard deduction only if salary exists
        std_ded = config["standard_deduction_new"] if salary > 0 else 0

        nps_ded = min(
            deductions.nps_80ccd1b,
            config["new_regime_80ccd1b_nps"]
        )

        total_deductions = std_ded + nps_ded

    else:

        # ✅ Standard deduction only if salary exists
        std_ded = config["standard_deduction_old"] if salary > 0 else 0

        hra_ex = compute_hra_exemption(
            income_data.basic,
            income_data.hra_received,
            deductions.rent_paid,
            deductions.is_metro
        )

        c80c = min(deductions.sec_80c, config["80c_limit"])
        nps = min(deductions.nps_80ccd1b, config["80ccd1b_nps_limit"])

        d80d_self = min(
            deductions.health_ins_self,
            config["80d_self_limit"]
        )

        d80d_par = min(
            deductions.health_ins_parents,
            config["80d_parents_senior_limit"]
            if deductions.parents_senior
            else config["80d_parents_limit"]
        )

        home_loan = min(
            deductions.home_loan_interest,
            config["home_loan_interest_24b"]
        )

        edu_loan = deductions.education_loan_interest
        donations = deductions.donations_80g
        lta = deductions.lta_claimed

        total_deductions = (
            std_ded +
            hra_ex +
            c80c +
            nps +
            d80d_self +
            d80d_par +
            home_loan +
            edu_loan +
            donations +
            lta
        )

    # Step 4: Taxable Income
    taxable_income = max(gross_income - total_deductions, 0)

    # Step 5: Slab Tax
    slabs = (
        config["new_regime_slabs"]
        if regime == "new"
        else config["old_regime_slabs"]
    )

    slab_tax = compute_slab_tax(taxable_income, slabs)

    # Step 6: Rebate
    tax_after_rebate = apply_rebate(
        slab_tax,
        taxable_income,
        regime,
        config
    )

    # Step 7: Surcharge
    surcharge = compute_surcharge(
        taxable_income,
        tax_after_rebate,
        config["surcharge"],
        regime
    )

    # Step 8: Cess
    cess = (
        tax_after_rebate + surcharge
    ) * config["health_education_cess"]

    total_tax = tax_after_rebate + surcharge + cess

    return {
        "gross_income": round(gross_income, 2),
        "total_deductions": round(total_deductions, 2),
        "taxable_income": round(taxable_income, 2),
        "slab_tax": round(slab_tax, 2),
        "rebate": round(slab_tax - tax_after_rebate, 2),
        "tax_after_rebate": round(tax_after_rebate, 2),
        "surcharge": round(surcharge, 2),
        "cess": round(cess, 2),
        "total_tax": round(total_tax, 2),
        "effective_rate": round(
            (total_tax / gross_income) * 100, 2
        ) if gross_income else 0,
        "monthly_tds": round(total_tax / 12, 2)
    }
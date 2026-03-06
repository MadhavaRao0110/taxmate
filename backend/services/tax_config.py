TAX_CONFIG = {
    "2025-26": {

        # ── NEW REGIME SLABS (Budget 2025 — effective FY 2025-26) ──────────
        # Basic exemption raised ₹3L → ₹4L
        # 30% slab now starts at ₹24L (was ₹15L)
        "new_regime_slabs": [
            (400000,       0.00),
            (800000,       0.05),
            (1200000,      0.10),
            (1600000,      0.15),
            (2000000,      0.20),
            (2400000,      0.25),
            (float('inf'), 0.30)
        ],

        # 87A Rebate — New Regime
        # Zero tax if net taxable income ≤ ₹12,00,000
        # Rebate = FULL tax (not a fixed amount)
        "new_regime_rebate_limit":   1200000,
        "new_regime_rebate_is_full": True,

        # Standard Deduction — New Regime
        "standard_deduction_new": 75000,
        # Note: ₹12,75,000 gross salary → ₹12,00,000 after std deduction → zero tax

        # ── OLD REGIME SLABS (unchanged) ──────────────────────────────────
        "old_regime_slabs": [
            (250000,       0.00),
            (500000,       0.05),
            (1000000,      0.20),
            (float('inf'), 0.30)
        ],

        # 87A Rebate — Old Regime
        # Zero tax if net taxable income ≤ ₹5,00,000
        # Rebate = min(tax, ₹12,500) — fixed cap
        "old_regime_rebate_limit":   500000,
        "old_regime_rebate_amount":  12500,
        "old_regime_rebate_is_full": False,

        # Standard Deduction — Old Regime
        "standard_deduction_old": 50000,

        # ── SURCHARGE ─────────────────────────────────────────────────────
        "surcharge": [
            (5000000,   0.10),
            (10000000,  0.15),
            (20000000,  0.25),
            (50000000,  0.37),   # 37% only under old regime
        ],
        # 37% surcharge abolished under new regime — cap is 25%
        "new_regime_max_surcharge": 0.25,

        # ── CESS ──────────────────────────────────────────────────────────
        "health_education_cess": 0.04,   # 4% on (tax + surcharge)

        # ── DEDUCTION LIMITS (Old Regime only) ────────────────────────────
        "80c_limit":                150000,
        "80ccd1b_nps_limit":         50000,
        "80d_self_limit":            25000,
        "80d_parents_limit":         25000,
        "80d_parents_senior_limit":  50000,
        "80e_no_limit":              True,
        "80g_depends_on_fund":       True,
        "home_loan_interest_24b":   200000,
        "lta_exemption":             True,
        "hra_exemption":             True,

        # ── NEW REGIME ALLOWED DEDUCTIONS ─────────────────────────────────
        "new_regime_standard_deduction": 75000,
        "new_regime_80ccd1b_nps":         50000,
    }
}

CURRENT_FY = "2025-26"
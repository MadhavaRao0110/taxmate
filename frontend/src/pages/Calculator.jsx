import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import api from "../services/api";
import IncomeForm from "../components/IncomeForm";
import DeductionsForm from "../components/DeductionsForm";
import RegimeResultCard from "../components/RegimeResultCard";
import RecommendationBanner from "../components/RecommendationBanner";
import WhatIfSimulator from "../components/WhatIfSimulator";

function Calculator() {
  const location = useLocation();

  const [incomeData, setIncomeData] = useState({
    basic: 0,
    hra_received: 0,
    special_allowance: 0,
    lta: 0,
    bonus: 0,
    freelance: 0,
    rental: 0,
    other_income: 0,
  });

  const [deductions, setDeductions] = useState({
    sec_80c: 0,
    nps_80ccd1b: 0,
    health_ins_self: 0,
    health_ins_parents: 0,
    parents_senior: false,
    education_loan_interest: 0,
    donations_80g: 0,
    home_loan_interest: 0,
    lta_claimed: 0,
    rent_paid: 0,
    is_metro: false,
  });

  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 🔹 Load saved calculation from History page
  useEffect(() => {
    if (location.state) {
      const calc = location.state;

      setIncomeData(calc.input_data.income);
      setDeductions(calc.input_data.deductions);

      setResults({
        old_regime: calc.old_regime_result,
        new_regime: calc.new_regime_result,
      });
    }
  }, [location.state]);

  const handleCalculate = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.post("/tax/calculate", {
        income: incomeData,
        deductions: deductions,
      });

      setResults(response.data);
    } catch {
      setError("Calculation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getRecommended = () => {
    if (!results) return null;

    return results.old_regime.total_tax <
      results.new_regime.total_tax
      ? "old"
      : "new";
  };

  const handleSave = async () => {
    if (!results) return;

    const name = prompt("Enter a name for this calculation:");
    if (!name) return;

    const recommended = getRecommended();

    try {
      await api.post("/calculations", {
        name,
        financial_year: "2025-26",
        input_data: { income: incomeData, deductions },
        old_regime_result: results.old_regime,
        new_regime_result: results.new_regime,
        recommended,
      });

      alert("Calculation saved successfully!");
    } catch {
      alert("Failed to save calculation.");
    }
  };

  const recommended = getRecommended();

  return (
    <div className="container mt-4">
      <h2>Tax Calculator</h2>

      <IncomeForm
        formData={incomeData}
        setFormData={setIncomeData}
      />

      <DeductionsForm
        deductions={deductions}
        setDeductions={setDeductions}
        regime="old"
      />

      <button
        className="btn btn-primary mb-3"
        onClick={handleCalculate}
        disabled={loading}
      >
        {loading ? "Calculating..." : "Calculate Tax"}
      </button>

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {results && (
        <>
          <div className="row">
            <div className="col-md-6">
              <RegimeResultCard
                title="Old Regime"
                result={results.old_regime}
                highlight={recommended === "old"}
              />
            </div>

            <div className="col-md-6">
              <RegimeResultCard
                title="New Regime"
                result={results.new_regime}
                highlight={recommended === "new"}
              />
            </div>
          </div>

          <RecommendationBanner
            oldResult={results.old_regime}
            newResult={results.new_regime}
          />

          <div className="mt-3">
            <button
              className="btn btn-success"
              onClick={handleSave}
            >
              Save This Calculation
            </button>
          </div>

          <WhatIfSimulator
            incomeData={incomeData}
            deductions={deductions}
            setDeductions={setDeductions}
            setResults={setResults}
          />
        </>
      )}
    </div>
  );
}

export default Calculator;
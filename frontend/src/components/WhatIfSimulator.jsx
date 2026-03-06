import { useEffect, useState } from "react";
import api from "../services/api";

function WhatIfSimulator({
  incomeData,
  deductions,
  setDeductions,
  setResults,
}) {
  const [local, setLocal] = useState({ ...deductions });

  useEffect(() => {
    setLocal(deductions);
  }, [deductions]);

  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        setDeductions(local);

        const response = await api.post("/tax/calculate", {
          income: incomeData,
          deductions: local,
        });

        setResults(response.data);
      } catch (err) {
        console.error(err);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [local]);

  const slider = (label, field, max) => (
    <div className="mb-3">
      <label className="form-label">{label}</label>

      <input
        type="range"
        min="0"
        max={max}
        step="1000"
        className="form-range"
        value={local[field]}
        onChange={(e) =>
          setLocal({
            ...local,
            [field]: Number(e.target.value),
          })
        }
      />

      <input
        type="number"
        className="form-control mt-2"
        value={local[field]}
        onChange={(e) =>
          setLocal({
            ...local,
            [field]: Number(e.target.value),
          })
        }
      />
    </div>
  );

  return (
    <div className="card p-4 mt-4">
      <h5>What If Simulator</h5>

      {slider("80C Investment", "sec_80c", 150000)}
      {slider("NPS (80CCD 1B)", "nps_80ccd1b", 50000)}
      {slider("Health Insurance (Self)", "health_ins_self", 25000)}
      {slider("Health Insurance (Parents)", "health_ins_parents", 50000)}
      {slider("Home Loan Interest", "home_loan_interest", 200000)}
      {slider("Education Loan Interest", "education_loan_interest", 300000)}
      {slider("Donations (80G)", "donations_80g", 200000)}
      {slider("Rent Paid", "rent_paid", 500000)}
      {slider("LTA Claimed", "lta_claimed", 100000)}
    </div>
  );
}

export default WhatIfSimulator;
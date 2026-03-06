import TaxBreakdownTable from "./TaxBreakdownTable";

function RegimeResultCard({ title, result, highlight }) {
  return (
    <div className={`card p-3 ${highlight ? "border-success border-3" : ""}`}>
      <h4>{title}</h4>

      <TaxBreakdownTable data={result} />

      <div className="mt-3">
        <h5 className="fw-bold text-primary">
          Total Tax Payable: ₹ {result.total_tax.toLocaleString()}
        </h5>
        <p>Effective Tax Rate: {result.effective_rate}%</p>
        <p>Monthly TDS Estimate: ₹ {result.monthly_tds.toLocaleString()}</p>
      </div>
    </div>
  );
}

export default RegimeResultCard;
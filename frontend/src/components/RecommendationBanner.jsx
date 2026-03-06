function RecommendationBanner({ oldResult, newResult }) {
  if (!oldResult || !newResult) return null;

  const oldTax = oldResult.total_tax;
  const newTax = newResult.total_tax;

  if (oldTax === newTax) {
    return (
      <div className="alert alert-secondary mt-4 text-center">
        Both regimes result in the same tax liability.
      </div>
    );
  }

  const recommended = oldTax < newTax ? "Old" : "New";
  const savings = Math.abs(oldTax - newTax);

  return (
    <div className="alert alert-success mt-4 text-center fw-bold">
      ✅ {recommended} Regime saves you ₹ {savings.toLocaleString()} this year
    </div>
  );
}

export default RecommendationBanner;
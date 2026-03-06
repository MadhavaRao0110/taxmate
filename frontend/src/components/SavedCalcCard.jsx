function SavedCalcCard({ calc, onLoad, onDelete }) {
  return (
    <div className="card p-3 mb-3">
      <h5>{calc.name}</h5>
      <p>Financial Year: {calc.financial_year}</p>
      <p>Recommended Regime: {calc.recommended.toUpperCase()}</p>

      <div>
        <button
          className="btn btn-primary me-2"
          onClick={() => onLoad(calc)}
        >
          Load
        </button>

        <button
          className="btn btn-danger"
          onClick={() => onDelete(calc.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default SavedCalcCard;
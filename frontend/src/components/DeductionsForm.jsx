function DeductionsForm({ deductions, setDeductions, regime }) {
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setDeductions({
      ...deductions,
      [name]: type === "checkbox" ? checked : Number(value),
    });
  };

  const isNew = regime === "new";

  return (
    <div className="card p-4 mb-4">
      <h4 className="mb-3">Deductions</h4>

      <div className="row">

        <div className="col-md-6 mb-3">
          <label>80C (PPF / ELSS / LIC / EPF)</label>
          <input
            type="number"
            className="form-control"
            name="sec_80c"
            value={deductions.sec_80c}
            onChange={handleChange}
            disabled={isNew}
          />
        </div>

        <div className="col-md-6 mb-3">
          <label>NPS 80CCD(1B)</label>
          <input
            type="number"
            className="form-control"
            name="nps_80ccd1b"
            value={deductions.nps_80ccd1b}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-6 mb-3">
          <label>Health Insurance (Self & Family)</label>
          <input
            type="number"
            className="form-control"
            name="health_ins_self"
            value={deductions.health_ins_self}
            onChange={handleChange}
            disabled={isNew}
          />
        </div>

        <div className="col-md-6 mb-3">
          <label>Health Insurance (Parents)</label>
          <input
            type="number"
            className="form-control"
            name="health_ins_parents"
            value={deductions.health_ins_parents}
            onChange={handleChange}
            disabled={isNew}
          />
        </div>

        <div className="col-md-6 mb-3 form-check">
          <input
            type="checkbox"
            className="form-check-input"
            name="parents_senior"
            checked={deductions.parents_senior}
            onChange={handleChange}
            disabled={isNew}
          />
          <label className="form-check-label">
            Parents are Senior Citizens
          </label>
        </div>

        <div className="col-md-6 mb-3">
          <label>Education Loan Interest (80E)</label>
          <input
            type="number"
            className="form-control"
            name="education_loan_interest"
            value={deductions.education_loan_interest}
            onChange={handleChange}
            disabled={isNew}
          />
        </div>

        <div className="col-md-6 mb-3">
          <label>Donations (80G)</label>
          <input
            type="number"
            className="form-control"
            name="donations_80g"
            value={deductions.donations_80g}
            onChange={handleChange}
            disabled={isNew}
          />
        </div>

        <div className="col-md-6 mb-3">
          <label>Home Loan Interest (24b)</label>
          <input
            type="number"
            className="form-control"
            name="home_loan_interest"
            value={deductions.home_loan_interest}
            onChange={handleChange}
            disabled={isNew}
          />
        </div>

        <div className="col-md-6 mb-3">
          <label>LTA Claimed</label>
          <input
            type="number"
            className="form-control"
            name="lta_claimed"
            value={deductions.lta_claimed}
            onChange={handleChange}
            disabled={isNew}
          />
        </div>

        <div className="col-md-6 mb-3">
          <label>Rent Paid</label>
          <input
            type="number"
            className="form-control"
            name="rent_paid"
            value={deductions.rent_paid}
            onChange={handleChange}
            disabled={isNew}
          />
        </div>

        <div className="col-md-6 mb-3 form-check">
          <input
            type="checkbox"
            className="form-check-input"
            name="is_metro"
            checked={deductions.is_metro}
            onChange={handleChange}
            disabled={isNew}
          />
          <label className="form-check-label">
            Metro City (for HRA)
          </label>
        </div>

      </div>
    </div>
  );
}

export default DeductionsForm;
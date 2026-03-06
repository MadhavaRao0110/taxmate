function IncomeForm({ formData, setFormData }) {
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: Number(value),
    });
  };

  return (
    <div className="card p-4 mb-4">
      <h4 className="mb-3">Salary Income</h4>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label>Basic Salary (Annual)</label>
          <input
            type="number"
            className="form-control"
            name="basic"
            value={formData.basic}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-6 mb-3">
          <label>HRA Received (Annual)</label>
          <input
            type="number"
            className="form-control"
            name="hra_received"
            value={formData.hra_received}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-6 mb-3">
          <label>Special Allowance</label>
          <input
            type="number"
            className="form-control"
            name="special_allowance"
            value={formData.special_allowance}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-6 mb-3">
          <label>LTA Received</label>
          <input
            type="number"
            className="form-control"
            name="lta"
            value={formData.lta}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-6 mb-3">
          <label>Bonus</label>
          <input
            type="number"
            className="form-control"
            name="bonus"
            value={formData.bonus}
            onChange={handleChange}
          />
        </div>
      </div>

      <hr className="my-4" />

      <h4 className="mb-3">Other Income</h4>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label>Freelance / Business Income</label>
          <input
            type="number"
            className="form-control"
            name="freelance"
            value={formData.freelance}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-6 mb-3">
          <label>Rental Income</label>
          <input
            type="number"
            className="form-control"
            name="rental"
            value={formData.rental}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-6 mb-3">
          <label>Other Income (Interest, Gifts, etc.)</label>
          <input
            type="number"
            className="form-control"
            name="other_income"
            value={formData.other_income}
            onChange={handleChange}
          />
        </div>
      </div>
    </div>
  );
}

export default IncomeForm;
function TaxBreakdownTable({ data }) {
  return (
    <table className="table table-bordered mt-3">
      <tbody>
        <tr>
          <th>Gross Total Income</th>
          <td>₹ {data.gross_income.toLocaleString()}</td>
        </tr>
        <tr>
          <th>Total Deductions</th>
          <td>₹ {data.total_deductions.toLocaleString()}</td>
        </tr>
        <tr>
          <th>Net Taxable Income</th>
          <td>₹ {data.taxable_income.toLocaleString()}</td>
        </tr>
        <tr>
          <th>Slab Tax</th>
          <td>₹ {data.slab_tax.toLocaleString()}</td>
        </tr>
        <tr>
          <th>Less: Rebate (87A)</th>
          <td>₹ {data.rebate.toLocaleString()}</td>
        </tr>
        <tr>
          <th>Tax After Rebate</th>
          <td>₹ {data.tax_after_rebate.toLocaleString()}</td>
        </tr>
        <tr>
          <th>Add: Surcharge</th>
          <td>₹ {data.surcharge.toLocaleString()}</td>
        </tr>
        <tr>
          <th>Add: Cess (4%)</th>
          <td>₹ {data.cess.toLocaleString()}</td>
        </tr>
      </tbody>
    </table>
  );
}

export default TaxBreakdownTable;
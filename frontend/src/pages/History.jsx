import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import SavedCalcCard from "../components/SavedCalcCard";

function History() {
  const [calculations, setCalculations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchCalculations = async () => {
    try {
      const response = await api.get("/calculations");
      setCalculations(response.data);
    } catch {
      setError("Failed to load saved calculations.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCalculations();
  }, []);

  const handleDelete = async (id) => {
    await api.delete(`/calculations/${id}`);
    fetchCalculations();
  };

  const handleLoad = (calc) => {
    navigate("/", { state: calc });
  };

  return (
    <div className="container mt-4">
      <h2>Saved Calculations</h2>

      {loading && <div>Loading...</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      {calculations.length === 0 && !loading && (
        <div className="alert alert-info">
          No saved calculations yet.
        </div>
      )}

      {calculations.map((calc) => (
        <SavedCalcCard
          key={calc.id}
          calc={calc}
          onLoad={handleLoad}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}

export default History;
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSuggestions, clearSuggestions } from '../store/suggestionSlice';
import { fetchRawMaterials } from '../store/rawMaterialSlice';

/**
 * Suggestions Page
 *
 * Calls the Greedy algorithm endpoint and displays:
 * - Which products to produce
 * - How many units of each
 * - Subtotal and total revenue
 */
export default function Suggestions() {
  const dispatch = useDispatch();
  const { data: suggestion, loading, error } = useSelector((state) => state.suggestions);
  const { items: rawMaterials } = useSelector((state) => state.rawMaterials);

  useEffect(() => {
    if (rawMaterials.length === 0) dispatch(fetchRawMaterials());
  }, [dispatch, rawMaterials.length]);

  const handleCalculate = () => {
    dispatch(fetchSuggestions());
  };

  const handleClear = () => {
    dispatch(clearSuggestions());
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2>Production Suggestions</h2>
          <p className="page-description">
            Greedy algorithm: prioritizes highest-value products first
          </p>
        </div>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={handleCalculate} disabled={loading}>
            {loading ? 'Calculating...' : '⚡ Calculate Production'}
          </button>
          {suggestion && (
            <button className="btn btn-secondary" onClick={handleClear}>
              Clear
            </button>
          )}
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {/* Stock Overview */}
      <div className="card">
        <h3>Current Stock Overview</h3>
        <div className="stock-grid">
          {rawMaterials.length === 0 ? (
            <p className="empty-state-inline">No raw materials registered.</p>
          ) : (
            rawMaterials.map(rm => (
              <div key={rm.id} className="stock-item">
                <span className="stock-name">{rm.name}</span>
                <span className={`stock-qty ${rm.stockQuantity <= 0 ? 'text-danger' : ''}`}>
                  {Number(rm.stockQuantity).toFixed(2)}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Suggestion Results */}
      {suggestion && (
        <>
          <div className="card suggestion-results">
            <h3>Production Plan</h3>
            {suggestion.suggestions.length === 0 ? (
              <div className="empty-state-box">
                <span className="empty-icon">📭</span>
                <p>No products can be manufactured with the current stock.</p>
                <p className="text-muted">
                  Add raw materials or check product-material associations.
                </p>
              </div>
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Unit Value</th>
                    <th>Quantity to Produce</th>
                    <th>Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {suggestion.suggestions.map((item) => (
                    <tr key={item.productId}>
                      <td><strong>{item.productName}</strong></td>
                      <td>R$ {Number(item.productValue).toFixed(2)}</td>
                      <td>
                        <span className="production-qty">{item.quantity}</span> units
                      </td>
                      <td className="td-value">
                        R$ {Number(item.subtotal).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {suggestion.suggestions.length > 0 && (
            <div className="card total-card">
              <div className="total-row">
                <span className="total-label">Total Estimated Revenue</span>
                <span className="total-value">
                  R$ {Number(suggestion.totalValue).toFixed(2)}
                </span>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

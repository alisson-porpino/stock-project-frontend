import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../store/productSlice';
import { fetchRawMaterials } from '../store/rawMaterialSlice';
import {
  fetchProductMaterials,
  addProductMaterial,
  updateProductMaterial,
  removeProductMaterial,
  clearProductMaterials,
  clearProductMaterialError,
} from '../store/productMaterialSlice';

/**
 * ProductDetails Page — manages which raw materials compose a product.
 */
export default function ProductDetails() {
  const { id } = useParams();
  const productId = parseInt(id);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { items: products } = useSelector((state) => state.products);
  const { items: rawMaterials } = useSelector((state) => state.rawMaterials);
  const { items: materials, loading, error } = useSelector((state) => state.productMaterials);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ rawMaterialId: '', quantityNeeded: '' });

  const product = products.find(p => p.id === productId);

  useEffect(() => {
    if (products.length === 0) dispatch(fetchProducts());
    if (rawMaterials.length === 0) dispatch(fetchRawMaterials());
    dispatch(fetchProductMaterials(productId));

    return () => {
      dispatch(clearProductMaterials());
    };
  }, [dispatch, productId, products.length, rawMaterials.length]);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => dispatch(clearProductMaterialError()), 5000);
      return () => clearTimeout(timer);
    }
  }, [error, dispatch]);

  // Filter out materials already associated with this product
  const availableMaterials = rawMaterials.filter(
    rm => !materials.some(pm => pm.rawMaterialId === rm.id)
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await dispatch(updateProductMaterial({
        productId,
        materialId: editingId,
        data: { quantityNeeded: parseFloat(formData.quantityNeeded) },
      }));
    } else {
      await dispatch(addProductMaterial({
        productId,
        data: {
          rawMaterialId: parseInt(formData.rawMaterialId),
          quantityNeeded: parseFloat(formData.quantityNeeded),
        },
      }));
    }

    resetForm();
  };

  const handleEdit = (pm) => {
    setEditingId(pm.rawMaterialId);
    setFormData({
      rawMaterialId: pm.rawMaterialId.toString(),
      quantityNeeded: pm.quantityNeeded.toString(),
    });
    setShowForm(true);
  };

  const handleRemove = (materialId) => {
    if (window.confirm('Remove this material from the product?')) {
      dispatch(removeProductMaterial({ productId, materialId }));
    }
  };

  const resetForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ rawMaterialId: '', quantityNeeded: '' });
  };

  if (!product && products.length > 0) {
    return (
      <div className="page">
        <div className="alert alert-error">Product not found.</div>
        <button className="btn btn-secondary" onClick={() => navigate('/products')}>
          ← Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <button className="btn btn-back" onClick={() => navigate('/products')}>
            ← Back
          </button>
          <h2>{product?.name || 'Loading...'}</h2>
          <p className="page-description">
            Value: <strong>R$ {product ? Number(product.value).toFixed(2) : '...'}</strong>
            {' — '}Manage raw materials needed to manufacture this product
          </p>
        </div>
        {!editingId && (
          <button
            className="btn btn-primary"
            onClick={() => { resetForm(); setShowForm(true); }}
            disabled={availableMaterials.length === 0}
            title={availableMaterials.length === 0 ? 'All materials already associated' : ''}
          >
            + Add Material
          </button>
        )}
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {showForm && (
        <div className="card form-card">
          <h3>{editingId ? 'Edit Quantity' : 'Add Material'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              {!editingId && (
                <div className="form-group">
                  <label htmlFor="rawMaterialId">Raw Material</label>
                  <select
                    id="rawMaterialId"
                    value={formData.rawMaterialId}
                    onChange={(e) => setFormData({ ...formData, rawMaterialId: e.target.value })}
                    required
                  >
                    <option value="">Select a material...</option>
                    {availableMaterials.map(rm => (
                      <option key={rm.id} value={rm.id}>
                        {rm.name} (Stock: {Number(rm.stockQuantity).toFixed(2)})
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <div className="form-group">
                <label htmlFor="quantityNeeded">Quantity Needed (per unit)</label>
                <input
                  id="quantityNeeded"
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={formData.quantityNeeded}
                  onChange={(e) => setFormData({ ...formData, quantityNeeded: e.target.value })}
                  placeholder="0.00"
                  required
                />
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  {editingId ? 'Update' : 'Add'}
                </button>
                <button type="button" className="btn btn-secondary" onClick={resetForm}>
                  Cancel
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="loading">Loading materials...</div>
      ) : (
        <div className="card">
          <table className="table">
            <thead>
              <tr>
                <th>Raw Material</th>
                <th>Quantity Needed</th>
                <th>Stock Available</th>
                <th>Max Producible</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {materials.length === 0 ? (
                <tr>
                  <td colSpan="5" className="empty-state">
                    No materials associated. Click "+ Add Material" to start.
                  </td>
                </tr>
              ) : (
                materials.map((pm) => {
                  const rawMaterial = rawMaterials.find(rm => rm.id === pm.rawMaterialId);
                  const stock = rawMaterial ? rawMaterial.stockQuantity : 0;
                  const maxUnits = pm.quantityNeeded > 0
                    ? Math.floor(stock / pm.quantityNeeded)
                    : 0;

                  return (
                    <tr key={pm.id}>
                      <td>{pm.rawMaterialName}</td>
                      <td>{Number(pm.quantityNeeded).toFixed(2)}</td>
                      <td>{Number(stock).toFixed(2)}</td>
                      <td>
                        <span className={maxUnits === 0 ? 'text-danger' : 'text-success'}>
                          {maxUnits} units
                        </span>
                      </td>
                      <td className="td-actions">
                        <button
                          className="btn btn-sm btn-warning"
                          onClick={() => handleEdit(pm)}
                        >
                          Edit Qty
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleRemove(pm.rawMaterialId)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

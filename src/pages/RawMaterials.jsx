import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchRawMaterials,
  createRawMaterial,
  updateRawMaterial,
  deleteRawMaterial,
  clearRawMaterialError,
} from '../store/rawMaterialSlice';

export default function RawMaterials() {
  const dispatch = useDispatch();
  const { items: materials, loading, error } = useSelector((state) => state.rawMaterials);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', stockQuantity: '' });

  useEffect(() => {
    dispatch(fetchRawMaterials());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => dispatch(clearRawMaterialError()), 5000);
      return () => clearTimeout(timer);
    }
  }, [error, dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name: formData.name,
      stockQuantity: parseFloat(formData.stockQuantity),
    };

    if (editingId) {
      await dispatch(updateRawMaterial({ id: editingId, data: payload }));
    } else {
      await dispatch(createRawMaterial(payload));
    }

    resetForm();
  };

  const handleEdit = (material) => {
    setEditingId(material.id);
    setFormData({
      name: material.name,
      stockQuantity: material.stockQuantity.toString(),
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure? Products using this material will lose the association.')) {
      dispatch(deleteRawMaterial(id));
    }
  };

  const resetForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ name: '', stockQuantity: '' });
  };

  const getStockBadge = (quantity) => {
    if (quantity <= 0) return 'badge badge-danger';
    if (quantity < 50) return 'badge badge-warning';
    return 'badge badge-success';
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2>Raw Materials</h2>
          <p className="page-description">Manage stock of raw materials</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => { resetForm(); setShowForm(true); }}
        >
          + New Material
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {showForm && (
        <div className="card form-card">
          <h3>{editingId ? 'Edit Material' : 'New Material'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Material name"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="stockQuantity">Stock Quantity</label>
                <input
                  id="stockQuantity"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.stockQuantity}
                  onChange={(e) => setFormData({ ...formData, stockQuantity: e.target.value })}
                  placeholder="0.00"
                  required
                />
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  {editingId ? 'Update' : 'Create'}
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
                <th>ID</th>
                <th>Name</th>
                <th>Stock Quantity</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {materials.length === 0 ? (
                <tr>
                  <td colSpan="5" className="empty-state">
                    No raw materials registered. Click "+ New Material" to start.
                  </td>
                </tr>
              ) : (
                materials.map((material) => (
                  <tr key={material.id}>
                    <td className="td-id">#{material.id}</td>
                    <td>{material.name}</td>
                    <td>{Number(material.stockQuantity).toFixed(2)}</td>
                    <td>
                      <span className={getStockBadge(material.stockQuantity)}>
                        {material.stockQuantity <= 0 ? 'Out of Stock' :
                         material.stockQuantity < 50 ? 'Low Stock' : 'In Stock'}
                      </span>
                    </td>
                    <td className="td-actions">
                      <button
                        className="btn btn-sm btn-warning"
                        onClick={() => handleEdit(material)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(material.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

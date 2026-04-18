import { useEffect, useState } from 'react';
import { http } from '../api/http.js';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { formatFCFA } from '../utils/formatters.js';

const emptyForm = {
  name: '',
  description: '',
  prixFCFA: 0,
  stock: 0,
  imageUrl: '',
  category: '',
};

const AdminProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState('');
  const { success, error: showError } = useToast();

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await http.get('/products');
      setProducts(data.data ?? []);
    } catch (error) {
      showError(error.response?.data?.message ?? 'Chargement des produits impossible.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'prixFCFA' || name === 'stock' ? Number(value) : value,
    }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId('');
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      if (editingId) {
        await http.put(`/products/${editingId}`, form);
        success('Produit mis a jour.');
      } else {
        await http.post('/products', form);
        success('Produit cree.');
      }
      resetForm();
      await fetchProducts();
    } catch (error) {
      showError(error.response?.data?.message ?? 'Enregistrement impossible.');
    } finally {
      setSaving(false);
    }
  };

  const onEdit = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name,
      description: product.description,
      prixFCFA: product.prixFCFA,
      stock: product.stock,
      imageUrl: product.imageUrl,
      category: product.category,
    });
  };

  const onDelete = async (id) => {
    const confirmed = window.confirm('Supprimer ce produit ?');
    if (!confirmed) return;

    try {
      await http.delete(`/products/${id}`);
      success('Produit supprime.');
      await fetchProducts();
    } catch (error) {
      showError(error.response?.data?.message ?? 'Suppression impossible.');
    }
  };

  return (
    <section className="page stack-gap">
      <header>
        <h1>Admin Produits</h1>
        <p>Creer, modifier et supprimer les articles.</p>
      </header>

      <form className="card form-grid" onSubmit={onSubmit}>
        <label>
          Nom
          <input name="name" value={form.name} onChange={onChange} required />
        </label>
        <label>
          Categorie
          <input name="category" value={form.category} onChange={onChange} required />
        </label>
        <label className="wide">
          Description
          <textarea name="description" value={form.description} onChange={onChange} required />
        </label>
        <label>
          Prix (FCFA)
          <input
            type="number"
            min="0"
            name="prixFCFA"
            value={form.prixFCFA}
            onChange={onChange}
            required
          />
        </label>
        <label>
          Stock
          <input type="number" min="0" name="stock" value={form.stock} onChange={onChange} required />
        </label>
        <label className="wide">
          URL image
          <input name="imageUrl" value={form.imageUrl} onChange={onChange} required />
        </label>
        <div className="actions">
          <button type="submit" className="btn" disabled={saving}>
            {saving ? 'Enregistrement...' : editingId ? 'Mettre a jour' : 'Creer'}
          </button>
          {editingId && (
            <button type="button" className="btn-secondary" onClick={resetForm}>
              Annuler
            </button>
          )}
        </div>
      </form>

      {loading ? (
        <LoadingSpinner label="Chargement..." />
      ) : (
        <div className="table-wrapper card">
          <table>
            <thead>
              <tr>
                <th>Nom</th>
                <th>Prix</th>
                <th>Stock</th>
                <th>Categorie</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td>{product.name}</td>
                  <td>{formatFCFA(product.prixFCFA)}</td>
                  <td>{product.stock}</td>
                  <td>{product.category}</td>
                  <td>
                    <div className="inline-actions">
                      <button className="btn-link" type="button" onClick={() => onEdit(product)}>
                        Modifier
                      </button>
                      <button className="btn-link danger" type="button" onClick={() => onDelete(product._id)}>
                        Supprimer
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default AdminProductsPage;

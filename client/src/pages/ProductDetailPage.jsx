import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { http } from '../api/http.js';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { formatFCFA } from '../utils/formatters.js';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addItem } = useCart();
  const { error: errorToast, success } = useToast();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const maxQuantity = useMemo(() => (product ? Math.max(1, product.stock) : 1), [product]);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await http.get(`/products/${id}`);
        setProduct(response.data.data);
      } catch (apiError) {
        setError(apiError.response?.data?.message || 'Impossible de charger ce produit.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <LoadingSpinner text="Chargement du produit..." />;
  }

  if (error || !product) {
    return <p className="feedback error">{error || 'Produit introuvable.'}</p>;
  }

  const handleAdd = () => {
    if (product.stock <= 0) {
      errorToast('Produit en rupture.');
      return;
    }
    addItem(product, quantity);
    success('Produit ajoute au panier.');
  };

  return (
    <section className="product-detail">
      <img className="product-detail__image" src={product.imageUrl} alt={product.name} />
      <div className="card product-detail__content">
        <span className="badge">{product.category}</span>
        <h1>{product.name}</h1>
        <p className="muted">{product.description}</p>
        <h2>{formatFCFA(product.prixFCFA)}</h2>
        <p>Stock disponible: {product.stock}</p>

        <label className="field">
          <span>Quantite</span>
          <input
            type="number"
            min={1}
            max={maxQuantity}
            value={quantity}
            onChange={(event) =>
              setQuantity(Math.min(maxQuantity, Math.max(1, Number(event.target.value) || 1)))
            }
          />
        </label>

        <button type="button" className="btn btn-primary" onClick={handleAdd} disabled={product.stock <= 0}>
          {product.stock > 0 ? 'Ajouter au panier' : 'Rupture de stock'}
        </button>
      </div>
    </section>
  );
}

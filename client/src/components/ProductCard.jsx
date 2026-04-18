import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { formatFCFA } from '../utils/formatters.js';

function ProductCard({ product }) {
  const { addItem } = useCart();

  return (
    <article className="card product-card">
      <Link to={`/products/${product._id}`} className="product-image-link">
        <img className="product-image" src={product.imageUrl} alt={product.name} loading="lazy" />
      </Link>
      <div className="product-content">
        <span className="badge">{product.category}</span>
        <h3>{product.name}</h3>
        <p className="muted">{product.description}</p>
        <div className="row-between">
          <strong>{formatFCFA(product.prixFCFA)}</strong>
          <small>Stock: {product.stock}</small>
        </div>
        <div className="action-row">
          <Link className="btn btn-secondary" to={`/products/${product._id}`}>
            Voir
          </Link>
          <button
            className="btn"
            type="button"
            onClick={() => addItem(product, 1)}
            disabled={product.stock <= 0}
          >
            {product.stock > 0 ? 'Ajouter' : 'Rupture'}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;

import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { formatFCFA } from '../utils/formatters.js';

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotals } = useCart();
  const navigate = useNavigate();
  const totals = getTotals('douala');

  if (items.length === 0) {
    return (
      <section className="empty-state">
        <h2>Votre panier est vide</h2>
        <p>Ajoutez des produits pour commencer votre commande.</p>
        <Link to="/" className="btn btn-primary">
          Voir le catalogue
        </Link>
      </section>
    );
  }

  return (
    <section className="page stack-lg">
      <h1>Mon panier</h1>
      <div className="cart-grid">
        <div className="panel">
          {items.map((item) => (
            <article key={item.productId} className="cart-item">
              <img className="cart-thumb" src={item.imageUrl} alt={item.name} />
              <div>
                <h3>{item.name}</h3>
                <p className="muted">{formatFCFA(item.prixFCFA)}</p>
                <div className="row gap-sm">
                  <label htmlFor={`qty-${item.productId}`}>Quantite</label>
                  <input
                    id={`qty-${item.productId}`}
                    type="number"
                    min="1"
                    max={item.stock}
                    value={item.quantity}
                    onChange={(event) => updateQuantity(item.productId, Number(event.target.value))}
                  />
                </div>
              </div>
              <button type="button" className="btn btn-secondary" onClick={() => removeItem(item.productId)}>
                Supprimer
              </button>
            </article>
          ))}
        </div>

        <aside className="panel">
          <h2>Resume</h2>
          <div className="totals">
            <div className="totals-line">
              <span>Sous-total</span>
              <strong>{formatFCFA(totals.subtotal)}</strong>
            </div>
            <div className="totals-line">
              <span>Livraison (Douala)</span>
              <strong>{formatFCFA(totals.deliveryFee)}</strong>
            </div>
            <div className="totals-line">
              <span>Total</span>
              <strong>{formatFCFA(totals.total)}</strong>
            </div>
          </div>
          <button type="button" className="btn btn-primary" onClick={() => navigate('/checkout')}>
            Passer a la commande
          </button>
        </aside>
      </div>
    </section>
  );
}

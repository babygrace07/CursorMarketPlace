import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import http from '../api/http.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { DELIVERY_FEES, PAYMENT_METHODS } from '../utils/constants.js';
import { formatFCFA } from '../utils/formatters.js';

const initialForm = {
  fullName: '',
  phone: '',
  city: '',
  district: '',
  addressLine: '',
  deliveryZone: 'douala',
  paymentMethod: 'cash_on_delivery',
};

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { items, getTotals, clearCart } = useCart();
  const { success, error: errorToast } = useToast();

  const [form, setForm] = useState({
    ...initialForm,
    fullName: user?.fullName || '',
    phone: user?.phone || '',
  });
  const [submitting, setSubmitting] = useState(false);

  const { subtotal, deliveryFee, total } = useMemo(
    () => getTotals(form.deliveryZone),
    [form.deliveryZone, getTotals],
  );

  const submit = async (event) => {
    event.preventDefault();
    if (!items.length) {
      errorToast('Le panier est vide.');
      navigate('/');
      return;
    }

    setSubmitting(true);
    try {
      await http.post('/orders', {
        customer: {
          fullName: form.fullName,
          phone: form.phone,
          city: form.city,
          district: form.district,
          addressLine: form.addressLine,
        },
        deliveryZone: form.deliveryZone,
        paymentMethod: form.paymentMethod,
        items: items.map((item) => ({ productId: item.productId, quantity: item.quantity })),
      });

      clearCart();
      success('Commande creee avec succes.');
      navigate('/my-orders');
    } catch (error) {
      const message = error.response?.data?.message || 'Impossible de finaliser la commande.';
      errorToast(message);
    } finally {
      setSubmitting(false);
    }
  };

  if (!items.length) {
    return (
      <section className="panel">
        <h1>Checkout</h1>
        <p>Votre panier est vide.</p>
      </section>
    );
  }

  return (
    <section className="checkout-grid">
      <form className="panel form-grid" onSubmit={submit}>
        <h1>Finaliser la commande</h1>
        <label>
          Nom complet
          <input
            required
            value={form.fullName}
            onChange={(event) => setForm((prev) => ({ ...prev, fullName: event.target.value }))}
          />
        </label>
        <label>
          Téléphone
          <input
            required
            value={form.phone}
            onChange={(event) => setForm((prev) => ({ ...prev, phone: event.target.value }))}
          />
        </label>
        <label>
          Ville
          <input
            required
            value={form.city}
            onChange={(event) => setForm((prev) => ({ ...prev, city: event.target.value }))}
          />
        </label>
        <label>
          Quartier
          <input
            required
            value={form.district}
            onChange={(event) => setForm((prev) => ({ ...prev, district: event.target.value }))}
          />
        </label>
        <label>
          Adresse
          <textarea
            required
            rows={3}
            value={form.addressLine}
            onChange={(event) => setForm((prev) => ({ ...prev, addressLine: event.target.value }))}
          />
        </label>
        <label>
          Zone de livraison
          <select
            value={form.deliveryZone}
            onChange={(event) => setForm((prev) => ({ ...prev, deliveryZone: event.target.value }))}
          >
            <option value="douala">Douala</option>
            <option value="yaounde">Yaoundé</option>
            <option value="autres">Autres</option>
          </select>
        </label>
        <label>
          Méthode de paiement
          <select
            value={form.paymentMethod}
            onChange={(event) => setForm((prev) => ({ ...prev, paymentMethod: event.target.value }))}
          >
            <option value={PAYMENT_METHODS.CASH}>Paiement à la livraison</option>
            <option value={PAYMENT_METHODS.MOBILE_MONEY}>Mobile Money (simulation)</option>
          </select>
        </label>

        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Traitement...' : 'Confirmer la commande'}
        </button>
      </form>

      <aside className="panel">
        <h2>Resume</h2>
        <p>Sous-total: {formatFCFA(subtotal)}</p>
        <p>Livraison: {formatFCFA(deliveryFee)}</p>
        <p className="strong">Total: {formatFCFA(total)}</p>
        {form.paymentMethod === PAYMENT_METHODS.MOBILE_MONEY && (
          <p className="helper">
            Paiement Mobile Money simule pour MVP.
          </p>
        )}
        <p className="helper">
          Bareme livraison: Douala {formatFCFA(DELIVERY_FEES.douala)}, Yaounde{' '}
          {formatFCFA(DELIVERY_FEES.yaounde)}, Autres {formatFCFA(DELIVERY_FEES.autres)}.
        </p>
      </aside>
    </section>
  );
};

export default CheckoutPage;

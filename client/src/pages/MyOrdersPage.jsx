import { useEffect, useState } from 'react';
import { http } from '../api/http.js';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import { DELIVERY_ZONE_LABELS, ORDER_STATUS_LABELS } from '../utils/constants.js';
import { formatFCFA, formatDate } from '../utils/formatters.js';

export default function MyOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      try {
        const { data } = await http.get('/orders/my');
        setOrders(data.data ?? []);
      } catch (apiError) {
        setError(apiError.response?.data?.message ?? 'Impossible de charger vos commandes.');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return <LoadingSpinner text="Chargement de vos commandes..." />;
  }

  if (error) {
    return <p className="feedback error">{error}</p>;
  }

  if (!orders.length) {
    return (
      <section className="panel">
        <h1>Mes commandes</h1>
        <p>Aucune commande pour le moment.</p>
      </section>
    );
  }

  return (
    <section className="stack-md">
      <h1>Mes commandes</h1>
      {orders.map((order) => (
        <article key={order._id} className="panel">
          <div className="row-between">
            <strong>#{order._id.slice(-6).toUpperCase()}</strong>
            <span className="badge">{ORDER_STATUS_LABELS[order.status] || order.status}</span>
          </div>
          <p>Date: {formatDate(order.createdAt)}</p>
          <p>Zone: {DELIVERY_ZONE_LABELS[order.deliveryZone] || order.deliveryZone}</p>
          <p>Total: {formatFCFA(order.totalFCFA)}</p>
          <div className="stack-xs">
            {order.items.map((item) => (
              <small key={`${order._id}-${item.product}`}>
                {item.quantity} x {item.name} ({formatFCFA(item.unitPriceFCFA)})
              </small>
            ))}
          </div>
        </article>
      ))}
    </section>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { http } from '../api/http.js';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { ORDER_STATUS_OPTIONS, ORDER_STATUS_LABELS } from '../utils/constants.js';
import { formatDate, formatFCFA } from '../utils/formatters.js';

function AdminOrdersPage() {
  const { error: toastError, success: toastSuccess } = useToast();
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const fetchOrders = async () => {
    setIsLoading(true);
    try {
      const { data } = await http.get('/orders');
      setOrders(data.data ?? []);
    } catch (error) {
      toastError(error.response?.data?.message || 'Chargement des commandes impossible.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const filteredOrders = useMemo(() => {
    if (!statusFilter) return orders;
    return orders.filter((order) => order.status === statusFilter);
  }, [orders, statusFilter]);

  const updateStatus = async (orderId, status) => {
    setUpdatingId(orderId);
    try {
      await http.patch(`/orders/${orderId}/status`, { status });
      setOrders((prev) => prev.map((order) => (order._id === orderId ? { ...order, status } : order)));
      toastSuccess('Statut de commande mis a jour.');
    } catch (error) {
      toastError(error.response?.data?.message || 'Mise a jour impossible.');
    } finally {
      setUpdatingId('');
    }
  };

  if (isLoading) {
    return (
      <section className="page">
        <LoadingSpinner text="Chargement des commandes..." />
      </section>
    );
  }

  return (
    <section className="page stack-gap">
      <header>
        <h1>Admin commandes</h1>
        <p>Visualisez les commandes et mettez a jour leur statut.</p>
      </header>

      <div className="filters">
        <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
          <option value="">Tous les statuts</option>
          {ORDER_STATUS_OPTIONS.map((status) => (
            <option key={status} value={status}>
              {ORDER_STATUS_LABELS[status]}
            </option>
          ))}
        </select>
      </div>

      {!filteredOrders.length ? (
        <p className="empty-state">Aucune commande pour le filtre selectionne.</p>
      ) : (
        <div className="table-wrapper card">
          <table>
            <thead>
              <tr>
                <th>Commande</th>
                <th>Client</th>
                <th>Date</th>
                <th>Total</th>
                <th>Paiement</th>
                <th>Statut</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order._id}>
                  <td>#{order._id.slice(-6).toUpperCase()}</td>
                  <td>
                    {order.customer.fullName}
                    <br />
                    <small>{order.customer.phone}</small>
                  </td>
                  <td>{formatDate(order.createdAt)}</td>
                  <td>{formatFCFA(order.totalFCFA)}</td>
                  <td>{order.paymentMethod === 'mobile_money' ? 'Mobile Money' : 'A la livraison'}</td>
                  <td>
                    <select
                      value={order.status}
                      disabled={updatingId === order._id}
                      onChange={(event) => updateStatus(order._id, event.target.value)}
                    >
                      {ORDER_STATUS_OPTIONS.map((status) => (
                        <option key={status} value={status}>
                          {ORDER_STATUS_LABELS[status]}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <div className="order-items">
                      {order.items.map((item) => (
                        <p key={`${order._id}-${item.product}`}>
                          {item.quantity} x {item.name}
                        </p>
                      ))}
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
}

export default AdminOrdersPage;

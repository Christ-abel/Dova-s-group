import React, { useEffect, useState } from 'react';

interface Order {
  id: string;
  order_number: string;
  status: 'pending' | 'shipped' | 'delivered';
  created_at: string;
  tracking_number: string | null;
}

const AdminDashboard: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isAuthenticated) {
      fetchOrders();
    }
  }, [isAuthenticated]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await fetch('http://localhost:3000/api/admin/orders');
      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();
      setOrders(data.orders);
    } catch (err) {
      setError('Could not fetch orders. Make sure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`http://localhost:3000/api/admin/orders/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        // Refresh orders locally
        setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus as any } : o));
      } else {
        alert('Failed to update status');
      }
    } catch (err) {
      alert('Error updating status');
    }
  };

  if (!isAuthenticated) {
    return (
      <div style={{ maxWidth: '400px', margin: '4rem auto', padding: '2rem', background: 'white', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '1.5rem', color: '#1a1a2e' }}>Admin Login</h2>
        <input 
          type="password" 
          placeholder="Enter Admin Password" 
          value={passwordInput}
          onChange={(e) => setPasswordInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              if (passwordInput === 'northstar') setIsAuthenticated(true);
              else alert('Incorrect password. Try "northstar"');
            }
          }}
          style={{ width: '100%', padding: '10px', marginBottom: '1rem', border: '1px solid #ccc', borderRadius: '4px' }}
        />
        <button 
          onClick={() => {
            if (passwordInput === 'northstar') setIsAuthenticated(true);
            else alert('Incorrect password. Try "northstar"');
          }}
          style={{ width: '100%', padding: '10px', background: '#1a1a2e', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          Login
        </button>
      </div>
    );
  }

  if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Admin Panel...</div>;
  if (error) return <div style={{ padding: '2rem', color: 'red' }}>{error}</div>;

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem' }}>
      <h2 style={{ marginBottom: '1.5rem', color: '#1a1a2e' }}>Admin Dashboard</h2>
      
      <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
              <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold' }}>Order Number</th>
              <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold' }}>Tracking #</th>
              <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold' }}>Status</th>
              <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id} style={{ borderBottom: '1px solid #dee2e6' }}>
                <td style={{ padding: '12px' }}>{order.order_number}</td>
                <td style={{ padding: '12px' }}>{order.tracking_number || 'N/A'}</td>
                <td style={{ padding: '12px' }}>
                  <span style={{ 
                    padding: '4px 8px', 
                    borderRadius: '4px',
                    fontSize: '0.85em',
                    fontWeight: 'bold',
                    background: order.status === 'delivered' ? '#d4edda' : order.status === 'shipped' ? '#cce5ff' : '#fff3cd',
                    color: order.status === 'delivered' ? '#155724' : order.status === 'shipped' ? '#004085' : '#856404'
                  }}>
                    {order.status.toUpperCase()}
                  </span>
                </td>
                <td style={{ padding: '12px' }}>
                  <select 
                    value={order.status}
                    onChange={(e) => updateStatus(order.id, e.target.value)}
                    style={{ padding: '6px', borderRadius: '4px', border: '1px solid #ced4da' }}
                  >
                    <option value="pending">Pending</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;

import React, { useState, useEffect } from 'react';
import { BASE_URL } from '../config';

const Orders = () => {
  const [orders, setOrders] = useState([]);

  // Fetch all orders from the Node API
  const fetchOrders = async () => {
    try {
      const data = await fetch(`${BASE_URL}/orders`).then((res) => res.json());
      setOrders(data);
    } catch (err) {
      console.error('Error fetching orders', err);
    }
  };

  // Fetch orders when the component mounts
  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="pa4">
      <h2 className="f3 mb3">Orders</h2>

      {orders && orders.length > 0 ? (
        <div className="overflow-auto">
          <table className="f6 w-100 mw8 center" cellSpacing="0">
            <thead>
              <tr className="stripe-dark">
                <th className="fw6 tl pa3 bg-white">Order ID</th>
                <th className="fw6 tl pa3 bg-white">Buyer Email</th>
                <th className="fw6 tl pa3 bg-white">Products</th>
                <th className="fw6 tl pa3 bg-white">Status</th>
              </tr>
            </thead>
            <tbody className="lh-copy">
              {orders.map((order) => (
                <tr key={order._id} className="stripe-dark">
                  <td className="pa3">{order._id}</td>
                  <td className="pa3">{order.buyerEmail}</td>
                  <td className="pa3">
                    {Array.isArray(order.products)
                      ? order.products.join(', ')
                      : ''}
                  </td>
                  <td className="pa3">{order.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>No orders found.</p>
      )}
    </div>
  );
};

export default Orders;

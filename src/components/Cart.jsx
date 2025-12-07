import React from 'react';
import PurchaseForm from './PurchaseForm';
import { useCart } from '../state/CartProvider';

const Cart = () => {
  const { cartItems, removeFromCart, updateItemQuantity, getCartTotal } =
    useCart();

  return (
    <div className="pa4">
      <h2 className="f3 mb3">Cart</h2>

      {cartItems && cartItems.length > 0 ? (
        <>
          <div className="overflow-auto">
            <table className="f6 w-100 mw8 center" cellSpacing="0">
              <thead>
                <tr className="stripe-dark">
                  <th className="fw6 tl pa3 bg-white">Product</th>
                  <th className="fw6 tl pa3 bg-white">Quantity</th>
                  <th className="fw6 tl pa3 bg-white">Price</th>
                  <th className="fw6 tl pa3 bg-white">Action</th>
                </tr>
              </thead>
              <tbody className="lh-copy">
                {cartItems.map((item) => (
                  <tr key={item._id} className="stripe-dark">
                    <td className="pa3">{item.description}</td>
                    <td className="pa3">
                      <button
                        className="br2 ba ph2 pv1 mh1"
                        onClick={() => updateItemQuantity(item._id, -1)}
                      >
                        -
                      </button>
                      <span className="ph2">{item.quantity}</span>
                      <button
                        className="br2 ba ph2 pv1 mh1"
                        onClick={() => updateItemQuantity(item._id, 1)}
                      >
                        +
                      </button>
                    </td>
                    <td className="pa3">
                      ${Number(item.price * item.quantity).toFixed(2)}
                    </td>
                    <td className="pa3">
                      <button
                        className="br2 ba ph2 pv1"
                        onClick={() => removeFromCart(item)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="tr mt3">
            <strong>Total: ${getCartTotal().toFixed(2)}</strong>
          </div>

          <div className="mt4">
            <PurchaseForm />
          </div>
        </>
      ) : (
        <p>Your cart is empty.</p>
      )}
    </div>
  );
};

export default Cart;

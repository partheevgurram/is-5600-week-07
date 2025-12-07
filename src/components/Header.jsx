import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../state/CartProvider';

const Header = () => {
  const { cartItems } = useCart();
  const totalItems = cartItems.reduce(
    (acc, item) => acc + (item.quantity || 0),
    0
  );

  return (
    <header className="bg-black-90 white-90 ph4 pv3">
      <nav className="flex items-center justify-between">
        <Link to="/" className="f3 fw6 link white-90 no-underline">
          Fullstack Prints
        </Link>

        <div className="flex items-center">
          <Link
            to="/"
            className="link white-80 hover-white dib mr3"
            aria-label="Products"
          >
            Products
          </Link>

          <Link
            to="/orders"
            className="link white-80 hover-white dib mr3"
            aria-label="Orders"
          >
            Orders
          </Link>

          <Link
            to="/cart"
            className="link white-80 hover-white dib"
            aria-label="Cart"
          >
            Cart ({totalItems})
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;

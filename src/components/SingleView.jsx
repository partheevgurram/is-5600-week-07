import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import '../App.css';
import { BASE_URL } from '../config';
import AddToCart from './AddToCart';

export default function SingleView() {
  const { id } = useParams();

  // single product state
  const [product, setProduct] = useState(null);

  // fetch product by id
  const fetchProductById = async (productId) => {
    const result = await fetch(`${BASE_URL}/products/${productId}`).then((res) =>
      res.json()
    );
    return result;
  };

  useEffect(() => {
    const getProduct = async () => {
      const data = await fetchProductById(id);
      setProduct(data);
    };

    getProduct();
  }, [id]);

  // show a spinner / placeholder until loaded
  if (!product) {
    return <div className="loading-spinner">Loading…</div>;
  }

  const { user } = product;
  const title = product.description ?? product.alt_description ?? 'Product';
  const style = product.urls
    ? { backgroundImage: `url(${product.urls['regular']})` }
    : {};

  return (
    <div className="pa4">
      <h1 className="f2">
        {user?.first_name} {user?.last_name}
      </h1>
      <h2 className="f4">Product ID: {id}</h2>

      <div className="mt3">
        <div
          className="br3 ba b--black-10 pa3 mb3 bg-center cover"
          style={style}
        >
          <h3 className="f3">{title}</h3>
        </div>

        <p className="f5">
          ❤️ {product.likes} &nbsp; | &nbsp; ${product.price}
        </p>

        <div className="mt3">
          <AddToCart product={product} />
        </div>
      </div>
    </div>
  );
}

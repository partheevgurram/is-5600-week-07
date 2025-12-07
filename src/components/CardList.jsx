import React, { useState, useEffect } from 'react';
import Card from './Card';
import Button from './Button';
import { BASE_URL } from '../config';

const CardList = () => {
  // how many products per page
  const limit = 10;

  // current offset and products
  const [offset, setOffset] = useState(0);
  const [products, setProducts] = useState([]);

  // fetch products from Node API using pagination
  const fetchProducts = () => {
    fetch(`${BASE_URL}/products?offset=${offset}&limit=${limit}`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
      })
      .catch((err) => {
        console.error('Error fetching products', err);
      });
  };

  // re-fetch whenever offset changes
  useEffect(() => {
    fetchProducts();
  }, [offset]);

  const handlePrevious = () => {
    setOffset((prev) => Math.max(prev - limit, 0));
  };

  const handleNext = () => {
    setOffset((prev) => prev + limit);
  };

  return (
    <div className="cf pa2">
      <div className="mt2 mb2">
        {products &&
          products.map((product) => (
            <Card key={product._id ?? product.id} {...product} />
          ))}
      </div>

      <div className="flex items-center justify-center pa4">
        <Button text="Previous" handleClick={handlePrevious} />
        <Button text="Next" handleClick={handleNext} />
      </div>
    </div>
  );
};

export default CardList;

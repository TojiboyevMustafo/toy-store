import React, { useState, useEffect } from 'react';
import './Shop.css';
import { useTranslation } from 'react-i18next';

const Shop = ({ onAddToCart }) => {
  const [products, setProducts] = useState([]);
  const { t, i18n } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(response => {
        // Agar server 404 yoki 500 kabi xatolik qaytarsa, uni ushlaydi
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        setError(t('shop.error'));
        setLoading(false);
      })
  }, [t]); // Til o'zgarganda xatolik xabarini yangilash uchun `t` ni qo'shamiz

  if (loading) return <p>{t('shop.loading')}</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="shop-container">
      <h1 className="h1">{t('shop.title')}</h1>
      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <img
              src={product.image}
              alt={product.title}
              className="product-image"
            />
            <h5 className="product-title" title={product.title}>{product.title}</h5>
            <p className="product-price"><strong>{t('shop.currency')}{product.price}</strong></p>
            <button className="add-to-cart-btn" onClick={() => onAddToCart(product)}>{t('cart.addToCart')}</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Shop
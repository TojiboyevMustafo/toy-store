import { useEffect, useState } from 'react';
import './Cart.css';
import { useTranslation } from 'react-i18next';

const Cart = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  purchaseHistory,
  onPlaceOrder,
}) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('cart');

  useEffect(() => {
    if (isOpen) setActiveTab('cart');
  }, [isOpen]);

  if (!isOpen) return null;

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className='cart-overlay' onClick={onClose}>
      <div className='cart-modal' onClick={(e) => e.stopPropagation()}>
        <div className='cart-header'>
          <h2>{t('cart.shoppingCart')}</h2>
          <button className='cart-close' onClick={onClose} aria-label='Close cart'>
            &times;
          </button>
        </div>

        <div className='cart-tabs'>
          <button
            className={`tab-btn ${activeTab === 'cart' ? 'active' : ''}`}
            onClick={() => setActiveTab('cart')}
          >
            {t('cart.activeCart')} ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})
          </button>
          <button
            className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            {t('cart.purchase')} ({purchaseHistory ? purchaseHistory.length : 0})
          </button>
        </div>

        <div className='cart-content-area'>
          {activeTab === 'cart' ? (
            cartItems.length === 0 ? (
              <div className='cart-empty'>
                <p>{t('cart.activeEmpty')}</p>
                <p className='cart-empty-sub'>{t('cart.activeTwo')}</p>
              </div>
            ) : (
              <>
                <div className='cart-table-container'>
                  <table className='cart-table'>
                    <thead>
                      <tr>
                        <th>{t('cart.product')}</th>
                        <th>{t('cart.price')}</th>
                        <th>{t('cart.quantity')}</th>
                        <th>{t('cart.total')}</th>
                        <th>{t('cart.action')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cartItems.map((item) => (
                        <tr key={item.id}>
                          <td className='product-info'>
                            <div className='product-image-container'>
                              <img src={item.image} alt={item.title} className='cart-item-img' />
                            </div>
                            <span className='cart-item-name'>{item.title}</span>
                          </td>
                          <td>${item.price.toFixed(2)} {t('')}</td>
                          <td>
                            <div className='quantity-control'>
                              <button onClick={() => onUpdateQuantity(item.id, -1)} className='qty-btn'>
                                -
                              </button>
                              <span className='qty-number'>{item.quantity}</span>
                              <button onClick={() => onUpdateQuantity(item.id, 1)} className='qty-btn'>
                                +
                              </button>
                            </div>
                          </td>
                          <td className='item-total'>${(item.price * item.quantity).toFixed(2)} {t('shop.currency')}</td>
                          <td>
                            <button className='remove-btn' onClick={() => onRemoveItem(item.id)} title={t('cart.remove')}>
                              &times;
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className='cart-footer'>
                  <div className='cart-summary'>
                    <span className='total-label'>{t('cart.totalPrice')}:</span>
                    <span className='total-value'>${totalPrice.toFixed(2)} {t('shop.currency')}</span>
                  </div>
                  <div className='cart-actions'>
                    <button className='continue-shopping' onClick={onClose}>
                      {t('cart.continueShopping')}
                    </button>
                    <button
                      className='checkout-btn'
                      onClick={() => {
                        onPlaceOrder();
                        setActiveTab('history');
                      }}
                    >
                      {t('cart.orderNow')}
                    </button>
                  </div>
                </div>
              </>
            )
          ) : (!purchaseHistory || purchaseHistory.length === 0 ? (
            <div className='cart-empty'>
              <p>{t('cart.purchaseFound')}</p>
              <p className='cart-empty-sub'>{t('cart.purchaseTwo')}</p>
            </div>
          ) : (
            <div className='history-container'>
              <div className='history-list'>
                {purchaseHistory.map((order) => (
                  <div key={order.id} className='history-card'>
                    <div className='history-card-header'>
                      <span className='order-id'>{t('cart.orderId')}: {order.id}</span>
                      <span className='order-date'>{order.date}</span>
                    </div>
                    <div className='history-card-body'>
                      {order.items.map((item) => (
                        <div key={item.id} className='history-item'>
                          <div className='history-item-detail'>
                            <div className='history-item-img-container'>
                              <img src={item.image} alt={item.title} className='history-item-img' />
                            </div>
                            <span className='history-item-name'>
                              {item.title} <strong className='history-item-qty'>x{item.quantity}</strong>
                            </span>
                          </div>
                          <span className='history-item-subtotal'>${(item.price * item.quantity).toFixed(2)} {t('shop.currency')}</span>
                        </div>
                      ))}
                    </div>
                    <div className='history-card-footer'>
                      <span className='order-total-label'>{t('cart.totalPaid')}:</span>
                      <span className='order-total-value'>${order.total.toFixed(2)} {t('shop.currency')}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Cart;

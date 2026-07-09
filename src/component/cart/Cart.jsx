import { useEffect, useState } from 'react';
import './Cart.css';

const Cart = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  purchaseHistory,
  onPlaceOrder,
}) => {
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
          <h2>Shopping Cart</h2>
          <button className='cart-close' onClick={onClose} aria-label='Close cart'>
            &times;
          </button>
        </div>

        <div className='cart-tabs'>
          <button
            className={`tab-btn ${activeTab === 'cart' ? 'active' : ''}`}
            onClick={() => setActiveTab('cart')}
          >
            Active Cart ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})
          </button>
          <button
            className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            Purchase History ({purchaseHistory ? purchaseHistory.length : 0})
          </button>
        </div>

        <div className='cart-content-area'>
          {activeTab === 'cart' ? (
            cartItems.length === 0 ? (
              <div className='cart-empty'>
                <p>Your cart is empty.</p>
                <p className='cart-empty-sub'>Choose beautiful toys from our shop to add them here!</p>
              </div>
            ) : (
              <>
                <div className='cart-table-container'>
                  <table className='cart-table'>
                    <thead>
                      <tr>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Total</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cartItems.map((item) => (
                        <tr key={item.id}>
                          <td className='product-info'>
                            <div className='product-image-container'>
                              <img src={item.image} alt={item.name} className='cart-item-img' />
                            </div>
                            <span className='cart-item-name'>{item.name}</span>
                          </td>
                          <td>${item.price.toFixed(2)} USD</td>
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
                          <td className='item-total'>${(item.price * item.quantity).toFixed(2)} USD</td>
                          <td>
                            <button className='remove-btn' onClick={() => onRemoveItem(item.id)} title='Remove item'>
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
                    <span className='total-label'>Total Price:</span>
                    <span className='total-value'>${totalPrice.toFixed(2)} USD</span>
                  </div>
                  <div className='cart-actions'>
                    <button className='continue-shopping' onClick={onClose}>
                      Continue Shopping
                    </button>
                    <button
                      className='checkout-btn'
                      onClick={() => {
                        onPlaceOrder();
                        setActiveTab('history');
                      }}
                    >
                      Order Now
                    </button>
                  </div>
                </div>
              </>
            )
          ) : (!purchaseHistory || purchaseHistory.length === 0 ? (
            <div className='cart-empty'>
              <p>No purchase history found.</p>
              <p className='cart-empty-sub'>Your completed orders will be listed here.</p>
            </div>
          ) : (
            <div className='history-container'>
              <div className='history-list'>
                {purchaseHistory.map((order) => (
                  <div key={order.id} className='history-card'>
                    <div className='history-card-header'>
                      <span className='order-id'>Order ID: {order.id}</span>
                      <span className='order-date'>{order.date}</span>
                    </div>
                    <div className='history-card-body'>
                      {order.items.map((item) => (
                        <div key={item.id} className='history-item'>
                          <div className='history-item-detail'>
                            <div className='history-item-img-container'>
                              <img src={item.image} alt={item.name} className='history-item-img' />
                            </div>
                            <span className='history-item-name'>
                              {item.name} <strong className='history-item-qty'>x{item.quantity}</strong>
                            </span>
                          </div>
                          <span className='history-item-subtotal'>${(item.price * item.quantity).toFixed(2)} USD</span>
                        </div>
                      ))}
                    </div>
                    <div className='history-card-footer'>
                      <span className='order-total-label'>Total Paid:</span>
                      <span className='order-total-value'>${order.total.toFixed(2)} USD</span>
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

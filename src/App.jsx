import { useState, useEffect } from 'react'
import './App.css'
import LanguageSwitcher from './LanguageSwitcher.jsx'
import Navbar from './component/header/Navbar'
import Header from './component/header/Header'
import Shop from './component/shop/Shop'
import Intro from './component/intro/Intro'
import About from './component/about/About'
import Photo from './component/photo/Photo'
import Foot from './component/foot/Foot'
import Cart from './component/cart/Cart'

const App = () => {
  // Load state from localStorage
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [purchaseHistory, setPurchaseHistory] = useState([])

  // Savat ochilganda orqa fonni qotirish
  useEffect(() => {
    const body = document.body;
    const scrollY = window.scrollY;

    if (isCartOpen) {
      body.classList.add('no-scroll');
      body.style.top = `-${scrollY}px`;
    } else {
      const top = body.style.top;
      body.classList.remove('no-scroll');
      body.style.top = '';
      window.scrollTo(0, parseInt(top || '0') * -1);
    }

  }, [isCartOpen]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id)
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prevCart, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id))
  }

  const updateQuantity = (id, amount) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + amount
            return { ...item, quantity: newQty }
          }
          return item
        })
        .filter((item) => item.quantity > 0)
    )
  }

  const placeOrder = () => {
    if (cart.length === 0) return

    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const newOrder = {
      id: `TS-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      }),
      items: cart.map((item) => ({
        id: item.id,
        name: item.name,
        title: item.title,
        price: item.price,
        quantity: item.quantity,
        image: item.image
      })),
      total: totalPrice
    }

    setPurchaseHistory((prev) => [newOrder, ...prev])
    setCart([])
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className='app'>
      <Navbar cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />
      <Header />
      <Shop onAddToCart={addToCart} />
      <Intro />
      <About />
      <Photo />
      <Foot />
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        purchaseHistory={purchaseHistory}
        onPlaceOrder={placeOrder}
      />
      
    </div>
  )
}

export default App
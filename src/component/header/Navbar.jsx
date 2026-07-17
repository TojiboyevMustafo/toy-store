import React, { useState } from 'react'
import './Header.css'
import Basket from '../../assets/basket.svg'
import { Drawer, Button, Menu } from 'antd'
import { MenuOutlined } from '@ant-design/icons'

const Navbar = ({ cartCount, onOpenCart }) => {
  const [open, setOpen] = useState(false)

  const showDrawer = () => setOpen(true)
  const onClose = () => setOpen(false)

  const handleScrollToTop = () => {
    onClose() // Menyuni yopish
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <>
      <div className='header-container'>
        <div className='header-one'>
          <h1 className='one-h1' onClick={handleScrollToTop}>
            ToyStore
          </h1>
          <div className='desktop-menu'>
            <h3 className='one-h3'>Catalog</h3>
            <h3 className='one-h3'>Delivery</h3>
            <h3 className='one-h3'>About</h3>
            <h3 className='one-h3'>Contacts</h3>
          </div>
          
        </div>
      <Drawer title='ToyStore' placement='right' onClose={onClose} open={open} width={280}>
        <Menu
          mode='vertical'
          onClick={onClose}
          items={[
            { key: '1', label: 'Catalog' },
            { key: '2', label: 'Delivery' },
            { key: '3', label: 'About' },
            { key: '4', label: 'Contacts' }
          ]}
        />
      </Drawer>
        <div className='header-right-section'>
          <div className='header-two' onClick={onOpenCart} style={{ cursor: 'pointer' }}>
            <h3 className='one-h3'>Cart</h3>
            <div className='cart-icon-wrapper'>
              <img src={Basket} alt='' />
              {cartCount > 0 && <span className='cart-badge'>{cartCount}</span>}
            </div>
          </div>
          <div className='hamburger-menu'>
            <Button
              type='text'
              icon={<MenuOutlined style={{ fontSize: '22px', color: '#111' }} />}
              onClick={showDrawer}
            />
          </div>
        </div>
      </div>  
    </>
  )
}

export default Navbar
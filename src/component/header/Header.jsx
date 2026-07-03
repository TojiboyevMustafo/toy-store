import React from 'react'
import './Header.css'        
import Basket from '../../assets/basket.svg'

const Header = () => {
  return (
    <div>
        <div className='header-container'>
            <div className="header-one">
                <h1 className='one-h1'>ToyStore</h1>
                <h3 className='one-h3'>Catalog</h3>
                <h3 className='one-h3'>Delivery</h3>
                <h3 className='one-h3'>About</h3>
                <h3 className='one-h3'>Contacts</h3>
            </div>
            <div className="header-two">
                <h3 className='one-h3'>Cart</h3>
                <img src={Basket} alt="" />
            </div>
        </div>
        <div className="header-center">
            <div className="header-show">
                <p>Say Hello to ToyStore!</p>
                <h1>Free Ecommerce 
                    <br />
                    Template for Webflow</h1>
                <button className="show-btn">Open Catalog</button>
            </div>
        </div>
    </div>
  )
}

export default Header
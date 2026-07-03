import React from 'react'
import './Shop.css'
import Teddy from '../../assets/teddy.png'
import Shape from '../../assets/shape-toy.png'
import Plush from '../../assets/plush.png'
import Dog from '../../assets/dog.png'
import Friend from '../../assets/friend.png'

const Shop = () => {
return (
    <div>
        <div className="shop-container">
            <div className="shop-one">
                <img className='shop-img' src={Teddy} alt="" />
                <div>
                    <h1 className="shop-title">Stuffed Animals</h1>
                    <button className="shop-button">Shop Now</button>
                </div>
            </div>
            <div className="shop-two">
                <img className='shop-img' src={Shape} alt="" />
                <div>
                    <h1 className="shop-title">Wooden Toys</h1>
                    <button className="shop-button">Shop Now</button>
                </div>
            </div>
        </div>
        <div className="shop-box-title">
            <h1>Stuffed Animals</h1>
        </div>
        <div className="shop-box-container">
            <div className="shop-box">
                <img className='teddy' src={Teddy} alt="" />
                <h3 className="box-h3">Teddy Bear</h3>
                <button className="box-btn">$ 30.00 USD</button>
            </div>
            <div className="shop-box">
                <img className='plush' src={Plush} alt="" />  
                <h3 className="box-h3">Mega Plush Toy</h3>
                <button className="box-btn">$ 38.00 USD</button>
            </div>
            <div className="shop-box">
                <img className='dog' src={Dog} alt="" />  
                <h3 className="box-h3">Cute Dog</h3>
                <button className="box-btn">$ 24.00 USD</button>
            </div>
            <div className="shop-box">
                <img className='friend' src={Friend} alt="" />  
                <h3 className="box-h3">Little Friend</h3>
                <button className="box-btn">$ 27.00 USD</button>    
            </div>
        </div>
        <div className="shop-box-title">
            <h1>Wooden Toys</h1>
        </div>
        <div className="shop-box-container">
            <div className="shop-box">
                <img className='wooden' src={Shape} alt="" />
                <h3 className="box-h3">Happy Flower</h3>
                <button className="box-btn">$ 38.00 USD</button>
            </div>
            <div className="shop-box">
                <img className='wooden' src={Shape} alt="" />
                <h3 className="box-h3">Lift Machine</h3>
                <button className="box-btn">$ 24.00 USD</button>
            </div>
            <div className="shop-box">
                <img className='wooden' src={Shape} alt="" />
                <h3 className="box-h3">Wooden Camera</h3>
                <button className="box-btn">$ 32.00 USD</button>
            </div>
            <div className="shop-box">
                <img className='wooden' src={Shape} alt="" />
                <h3 className="box-h3">Little Rabbit</h3>
                <button className="box-btn">$ 16.00 USD</button>
            </div>
        </div>
    </div>
  )
}

export default Shop
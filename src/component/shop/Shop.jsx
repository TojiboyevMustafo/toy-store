import React, { useRef } from 'react';
import Teddy from '../../assets/teddy.png'
import Shape from '../../assets/shape-toy.png'
import Plush from '../../assets/plush.png'
import Dog from '../../assets/dog.png'
import Friend from '../../assets/friend.png'
import Machine from '../../assets/machine.png'
import Camera from '../../assets/camera.png'
import Rabbit from '../../assets/rabbit.png'
import './Shop.css'

const Shop = ({ onAddToCart }) => {
  const stuffedAnimals = [
    { id: 'teddy-bear', name: 'Teddy Bear', price: 30.00, image: Teddy, className: 'teddy' },
    { id: 'mega-plush', name: 'Mega Plush Toy', price: 38.00, image: Plush, className: 'plush' },
    { id: 'cute-dog', name: 'Cute Dog', price: 24.00, image: Dog, className: 'dog' },
    { id: 'little-friend', name: 'Little Friend', price: 27.00, image: Friend, className: 'friend' }
  ];

  const woodenToys = [
    { id: 'happy-flower', name: 'Happy Flower', price: 38.00, image: Shape, className: 'wooden' },
    { id: 'lift-machine', name: 'Lift Machine', price: 24.00, image: Machine, className: 'machine' },
    { id: 'wooden-camera', name: 'Wooden Camera', price: 32.00, image: Camera, className: 'camera' },
    { id: 'little-rabbit', name: 'Little Rabbit', price: 16.00, image: Rabbit, className: 'rabbit' }
  ];

  const stuffedAnimalsRef = useRef(null);
  const woodenToysRef = useRef(null);

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
        <div className="shop-container">
            <div className="shop-one">
                <img className='shop-img' src={Teddy} alt="" />
                <div>
                    <h1 className="shop-title">Stuffed Animals</h1>
                    <button className="shop-stuffed" onClick={() => scrollToSection(stuffedAnimalsRef)}>
                      Shop Now
                    </button>
                </div>
            </div>
            <div className="shop-two">
                <img className='shop-img' src={Shape} alt="" />
                <div>
                    <h1 className="shop-title">Wooden Toys</h1>
                    <button className="shop-wooden" onClick={() => scrollToSection(woodenToysRef)}>
                      Shop Now
                    </button>
                </div>
            </div>
        </div>
        <div className="shop-box-title">
            <h1 ref={stuffedAnimalsRef}>Stuffed Animals</h1>
        </div>
        <div className="shop-box-container">
            {stuffedAnimals.map((toy) => (
                <div className="shop-box" key={toy.id}>
                    <img className={toy.className} src={toy.image} alt={toy.name} />
                    <h3 className="box-h3">{toy.name}</h3>
                    <button className="box-btn" onClick={() => onAddToCart(toy)} title="Add to Cart">
                        $ {toy.price.toFixed(2)} USD
                    </button>
                </div>
            ))}
        </div>
        <div className="shop-box-title">
            <h1 ref={woodenToysRef}>Wooden Toys</h1>
        </div>
        <div className="shop-box-container">
            {woodenToys.map((toy) => (
                <div className="shop-box" key={toy.id}>
                    <img className={toy.className} src={toy.image} alt={toy.name} />
                    <h3 className="box-h3">{toy.name}</h3>
                    <button className="box-btn" onClick={() => onAddToCart(toy)} title="Add to Cart">
                        $ {toy.price.toFixed(2)} USD
                    </button>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Shop
import React from 'react'
import "./PhotoCard.css"
import Doll from '../../../assets/card.png'

const PhotoCard = () => {
  return (
    <div className='photo-card'>
        <img src={Doll} alt="Toy" />
    </div>
  )
}

export default PhotoCard
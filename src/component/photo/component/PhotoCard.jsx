import React from 'react'
import "./PhotoCard.css"
import Doll from '../../../assets/card.png'

const PhotoCard = ({ className }) => {
  return (
    <div className={`photo-card ${className || ''}`}>
        <img src={Doll} alt="Toy" />
    </div> 
  )
}

export default PhotoCard
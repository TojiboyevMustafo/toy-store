import React, { useState } from 'react'
import './Photo.css'
import PhotoCard from './component/PhotoCard'

const Photo = () => {
  const [showAll, setShowAll] = useState(false)
  
  // 12 ta elementli massiv
  const allCards = Array.from({ length: 12 }, (_, index) => index)

  return (
    <div className='photo'>
        <div className='photo-head'>
            <p className='photo-p'>@ElasticThemes</p>
            <h1 className='photo-h1'>We're on Instagram!</h1>
        </div>
        
        <div className='photo-cards'>
            {allCards.map((item, index) => {
              // Agar showAll false bo'lsa va index 5 dan katta bo'lsa (ya'ni keyingi 6 ta card), 
              // ularga 'hide-card' klassini berib yashiramiz
              const isHidden = !showAll && index >= 6;
              
              return (
                <div key={`card-${item}`} className={isHidden ? 'hide-card' : ''}>
                  <PhotoCard />
                </div>
              );
            })}
        </div>
        <div className='photo-btn-wrapper'>
            <button type="button" className='photo-btn' onClick={() => setShowAll((prev) => !prev)}>
                {showAll ? 'Show Less Photos' : 'See More Photos'}
            </button>
        </div>
    </div>
  )
}

export default Photo
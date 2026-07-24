import React, { useState } from 'react'
import './Photo.css'
import PhotoCard from './component/PhotoCard'
import { useTranslation } from 'react-i18next'

const Photo = () => {
  const [showAll, setShowAll] = useState(false)
  const { t } = useTranslation()
  
  // 12 ta elementli massiv
  const allCards = Array.from({ length: 12 }, (_, index) => index)

  return (
    <div className='photo'>
        <div className='photo-head'>
            <p className='photo-p'>{t('photo.nick')}</p>
            <h1 className='photo-h1'>{t('photo.were')}</h1>
        </div>
        
        <div className='photo-cards'>
            {allCards.map((item, index) => {
              // Agar showAll false bo'lsa va index 5 dan katta bo'lsa (ya'ni keyingi 6 ta card), 
              // ularga 'hide-card' klassini berib yashiramiz
              const isHidden = !showAll && index >= 6;
              
              return (
                <PhotoCard key={`card-${item}`} className={isHidden ? 'hide-card' : ''} />
              );
            })}
        </div>
        <div className='photo-btn-wrapper'>
            <button type="button" className='photo-btn' onClick={() => setShowAll((prev) => !prev)}>
                {showAll ? t('photo.less') : t('photo.show')}
            </button>
        </div>
    </div>
  )
}

export default Photo
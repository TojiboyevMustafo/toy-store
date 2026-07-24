import React from 'react'
import './Intro.css'
import videoBg from '../../assets/videos/video.mp4'
import { useTranslation } from 'react-i18next'

const Intro = () => {
  const { t } = useTranslation()

  return (
    <div>
        <div className='intro-center'>
            <div className="video-overlay"></div>
            <video autoPlay loop muted className="intro-video">
                <source src={videoBg} type="video/mp4" />
            </video>
            <div className="intro-title">
                <p className='title-p'>{t('intro.aboutThe')}</p>
                <h1 className='title-h1'>{t('intro.watchOur')}</h1>
                <p className="intro-p">{t('intro.introTitle')}</p>
            </div>
        </div>
    </div>
  )
}

export default Intro
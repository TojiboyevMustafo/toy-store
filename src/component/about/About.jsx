import React from 'react'
import './About.css'
import Bro from '../../assets/bro.png'
import Telegram from '../../assets/telegram.svg'
import { useTranslation } from 'react-i18next'

const About = () => {
    const { t } = useTranslation()

    return (
        <div className='about'> 
            <div className='about-head'>
                <p className='head-p'>{t('about.madeFor')}</p>
                <h1 className="head-h1">{t('about.simple')}</h1>
            </div>
            <div className='about-center'>
                <div className="about-one">
                    <h1 className="about-h1">{t('about.aviable')}</h1>
                    <p className="about-p">{t('about.aboutTitle')}</p>
                    <button className="about-btn">{t('about.getIt')}</button>
                </div>
                <div className='about-two'>
                    <img className='about-bro-img' src={Bro} alt="Bro" />
                </div>
            </div>
            <div className='about-foot'>
                <div className='about-foot-one'>
                    <img src={Telegram} alt="" />
                    <h2>{t('about.subscribe')}</h2>
                </div>
                <div className='about-foot-two'>
                    <input className="foot-input" type="text" placeholder='Enter' />
                    <button className="foot-btn"></button>
                </div>
            </div>
        </div>
    )
}

export default About
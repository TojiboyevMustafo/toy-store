import React from 'react'
import './Foot.css'
import Twitter from '../../assets/twitter.svg'
import Facebook from '../../assets/facebook.svg'
import Instagram from '../../assets/instagram.svg'
import Pinterest from '../../assets/pinterest.svg'
import Youtube from '../../assets/youtube.svg'
import { useTranslation } from 'react-i18next'

const Foot = () => {
  const { t } = useTranslation()

  return (
    <div className='foot'>
      <div className='foot-start'>
        <div>
          <h1 className='foot-one-h1'>{t('toyStore')}</h1>
        </div>
        <div className='foot-two'>
          <p className='foot-two-p'>{t('catalog')}</p>
          <p className='foot-two-p'>{t('catalog')}</p>
          <p className='foot-two-p'>{t('delivery')}</p>
          <p className='foot-two-p'>{t('aboutHeader')}</p>
          <p className='foot-two-p'>{t('contacts')}</p>
        </div>
        <div className='foot-three'>
          <img src={Twitter} alt='' />
          <img src={Facebook} alt='' />
          <img src={Instagram} alt='' />
          <img src={Pinterest} alt='' />
          <img src={Youtube} alt='' />
        </div>
      </div>
      <div className='end'>
        <div className='end-one'>
          <p className='end-p'>{t('foot.by')}</p>
          <p className='end-p'>{t('foot.company')}</p>
        </div>
        <div className='end-two'>
          <p className='end-p'>{t('foot.one')}</p>
          <p className='end-p'>{t('foot.two')}</p>
          <p className='end-p'>{t('foot.three')}</p>
          <p className='end-p'>{t('foot.four')}</p>
        </div>
      </div>
    </div>
  )
}

export default Foot
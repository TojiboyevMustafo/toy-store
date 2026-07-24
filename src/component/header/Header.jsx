import './Header.css'
import { useTranslation } from 'react-i18next'

const Header = () => {
  const { t } = useTranslation()

  return (
    <div className='header-center'>
      <div className='header-show'>
        <p>{t('sayHello')}</p>
        <h1>
          {t('free').split(' ')[0]} {t('free').split(' ')[1]}
          <br />
          {t('free').split(' ').slice(2).join(' ')}
        </h1>
        <button className='show-btn'>{t('openCatalog')}</button>
      </div>
    </div>
  )
}

export default Header
import { useTranslation } from "react-i18next";
import { Dropdown, Button, Menu } from 'antd';
import './LanguageSwitcher.css'

// Bayroq rasmlarini import qilish
import usFlag from './assets/usa.png'
import ruFlag from './assets/ru.png';
import uzFlag from './assets/uz.png';

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  // Har bir til uchun ma'lumotlarni saqlash
  const languages = {
    en: { name: 'EN', flag: usFlag },
    ru: { name: 'RU', flag: ruFlag },
    uz: { name: 'UZ', flag: uzFlag },
  };

  const handleLanguageChange = (lng) => {
    i18n.changeLanguage(lng);
  };

  // Ochiladigan menyu elementlarini yaratish
  const menuItems = Object.keys(languages)
    .filter((lng) => lng !== i18n.language) // Joriy tildan boshqa tillarni filtrlaymiz
    .map((lng) => ({
      key: lng,
      label: (
        <div onClick={() => handleLanguageChange(lng)} className="language-menu-item">
          <img src={languages[lng].flag} alt={languages[lng].name} className="flag-icon" />
          <span>{languages[lng].name}</span>
        </div>
      ),
    }));

  const currentLanguage = languages[i18n.language];

  return (
    <Dropdown menu={{ items: menuItems }} trigger={['click']}>
      <Button type="text" className="language-switcher-button">
        {currentLanguage && (
          <img src={currentLanguage.flag} alt={currentLanguage.name} className="flag-icon" />
        )}
        <span className="lang-code">{currentLanguage?.name}</span>
      </Button>
    </Dropdown>
  );
}
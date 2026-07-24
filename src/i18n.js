import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// Barcha tarjima fayllarini dinamik ravishda xom matn sifatida import qilish.
// Bu Vite serveridagi JSON'ni qayta ishlash xatolarini chetlab o'tadi.
const translationsRaw = import.meta.glob(
  "./assets/locales/*/translation.json",
  { as: "raw", eager: true }
);

// Resurslarni i18next uchun mos formatga o'tkazish
const resources = Object.keys(translationsRaw).reduce((acc, path) => {
  // Fayl yo'lidan til kodini ajratib olamiz (masalan, 'en', 'uz', 'ru')
  const lang = path.match(/.\/assets\/locales\/(.*)\/translation.json/)[1];
  try {
    // Xom matnni JSON.parse yordamida obyektga o'giramiz
    acc[lang] = { translation: JSON.parse(translationsRaw[path]) };
  } catch (e) {
    console.error(`Xatolik: ${path} faylini o'qib bo'lmadi:`, e);
    throw new Error(`Tarjima faylini o'qishda xatolik: ${path}`);
  }
  return acc;
}, {});

i18n
  // i18n ni react-i18next'ga o'tkazamiz
  .use(initReactI18next)
  // i18n'ni sozlash
  .init({
    resources, // Dinamik ravishda yaratilgan resurslarni ishlatamiz
    lng: "en",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
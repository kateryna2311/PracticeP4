// src/components/ScrollToHashElement.jsx (Новий файл)
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToHashElement = () => {
  const location = useLocation();

  useEffect(() => {
    // 1. Отримуємо хеш (наприклад, #Menu)
    const { hash } = location; 

    if (hash) {
      // 2. Видаляємо символ #
      const elementId = hash.replace('#', ''); 
      // 3. Знаходимо елемент за ідентифікатором
      const element = document.getElementById(elementId);

      if (element) {
        // 4. Прокручуємо до елемента
        // Використовуємо setTimeout, щоб дати браузеру час для рендерингу перед прокруткою
        setTimeout(() => {
            element.scrollIntoView({ behavior: 'smooth' });
        }, 0);
      }
    } else {
        // Якщо хешу немає (наприклад, перехід на /), прокручуємо на самий верх.
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location]); // Запускати ефект при кожній зміні URL-адреси

  return null;
};

export default ScrollToHashElement;
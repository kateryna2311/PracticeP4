
import { Link } from 'react-router-dom'; 
import './Navigation.css';

function Navigation() {
  return (
    <nav className="main-nav">
      <ul>
        {/* Посилання на головну сторінку */}
        <li><Link to="/">Головна</Link></li> 
        
        {/* Оновлено: Використовуємо Link для перенаправлення на головну сторінку (/) 
           та додаємо #хеш для прокрутки.
        */}
        <li><Link to="/#Menu">Меню</Link></li> 
        <li><Link to="/#Customflavors">Прянощі</Link></li>
        
        {/* Посилання на окрему сторінку "Про нас" */}
        <li><Link to="/aboutus">ПроНас</Link></li> 
      </ul>
    </nav>
  );
}

export default Navigation;

/*
import { Link } from 'react-router-dom'; // <-- Імпортуємо Link
import './Navigation.css';

function Navigation() {
  return (
    <nav className="main-nav">
      <ul>
        <li><Link to="/">Головна</Link></li> 

        <li><a href="#Menu">Меню</a></li>
        <li><a href="#Customflavors">Прянощі</a></li>
        <li><Link to="/aboutus">ПроНас</Link></li> 
      </ul>
    </nav>
  );
}

export default Navigation;
*/
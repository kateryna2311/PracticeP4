
import './Hero.css';
// import Navigation from '../navigation/Navigation'; // <-- Видаляємо імпорт

function Hero() {
  return (
    <div className="main">
      <div className="blur-img">
        {/* <Navigation />  <-- Видаляємо звідси */}
        <div className="main-body">
          <div className="foreground">
            <h1>Zelo Cafe</h1>
            <p>Все, що потрібно, щоб почуватися краще.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;

/*
import './Hero.css';
import Navigation from '../navigation/Navigation';

function Hero() {
  return (
    <div className="main">
      <div className="blur-img">
        <Navigation />
        <div className="main-body">
          <div className="foreground">
            <h1>Zelo Cafe</h1>
            <p>Все, що потрібно, щоб почуватися краще.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
*/

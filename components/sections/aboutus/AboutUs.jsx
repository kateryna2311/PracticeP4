
import './AboutUs.css';
import CafeMap from './CafeMap'; 

function AboutUs() {
  return (
    <>
      <hr/>
      <section className="menu-section-small" id="AboutUs">
          <h2 className="section-header">Про наше кафе</h2>
          <p>
              «Zelo» — це унікальна крамниця-кафе, де середньовічна атмосфера переплітається з магією. 
              Це місце, де кожен гість не просто щось купує, a занурюється в атмосферу історії та містики. 
              Тут можна насолодитися ароматною кавою, пахучими трав'яними коктейлями та 
              реконструкціями середньовічних десертів XIV-XV століть, таких як 
              яблучно-цибулевий тарт, бурбонезький пиріг та марципановий пиріг.
          </p>
      </section>
      <hr/>
            <section className="menu-section-small">
          <h2 className="section-header">Як нас знайти</h2>
          <p className="mb">
              Україна, Закарпатська область,
              м. Ужгород, вул. Корзо 5, Крамниця-кав'ярня "Zelo"
          </p>
          <div className="map-container-wrapper">
              <CafeMap /> 
          </div>
      </section>
      <hr/>
      <section className="menu-section-small">
          <h2 className="section-header">Зв'яжіться з нами</h2>
          <p className="mb">
              Слідкуйте за нами в соціальних мережах нижче. Дякуємо.
          </p>

          <div className="social-icons">
                <a href="https://www.facebook.com/zeloartagroua/" className="social-link">
                    <i className="fab fa-facebook-f"></i>
                </a>
                <a href="https://www.instagram.com/zeloartagroua/" className="social-link">
                    <i className="fab fa-instagram"></i>
                </a>
                <a href="https://pin.it/6qK2DcC4b" className="social-link">
                    <i className="fab fa-pinterest-p"></i>
                </a>
          </div>
      </section>
    </>
  );
}

export default AboutUs;

/*
import './AboutUs.css';

function AboutUs() {
  return (
    <>
      <hr />
      <section className="menu-section-small" id="AboutUs">
          <h2 className="section-header">Про наше кафе</h2>
          <p>
              «Zelo» — це унікальна крамниця-кафе, де середньовічна атмосфера переплітається з магією. 
              Це місце, де кожен гість не просто щось купує, а занурюється в атмосферу історії та містики. 
              Тут можна насолодитися ароматною кавою, пахучими трав'яними коктейлями та 
              реконструкціями середньовічних десертів XIV–XV століть, таких як 
              яблучно-цибулевий тарт, бурбонезький пиріг та марципановий пиріг.
          </p>
      </section>
      <hr/>
      <section className="menu-section-small">
          <h2 className="section-header">Зв'яжіться з нами</h2>
          <p className="mb">
              Слідкуйте за нами в соціальних мережах нижче. Дякуємо.
          </p>
          <div className="social-icons">
                <a href="https://www.facebook.com/zeloartagroua/" className="social-link">
                    <i className="fab fa-facebook-f"></i>
                </a>
                <a href="https://www.instagram.com/zeloartagroua/" className="social-link">
                    <i className="fab fa-instagram"></i>
                </a>
                <a href="https://pin.it/6qK2DcC4b" className="social-link">
                    <i className="fab fa-pinterest-p"></i>
                </a>
          </div>
      </section>
    </>
  );
}

export default AboutUs;
*/
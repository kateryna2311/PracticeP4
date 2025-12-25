
import './Flavors.css';

const HerbFigure = ({ src, alt, name }) => (
    <figure className="herb">
        <img 
            src={src} 
            alt={alt} 
            className="herb-img" 
        />
        <figcaption><span className="herb-name">{name}</span></figcaption>
    </figure>
);


function Flavors() {
  return (
    <section className="menu-section" id="Customflavors">
        <h2 className="section-header">Прянощі</h2>

        <p className="herb-description">
            <span>Будь-яка кава чи молочний напій можуть бути замовлені з</span><br/>
        </p>

        <div className="herbs">
            <HerbFigure 
                src="https://veggiegardenseeds.com.au/cdn/shop/files/VGS_GreenhouseSweetPea_Oct22_0062_SSH_1374.jpg?v=1753784090&width=1080" 
                alt="М'ята" 
                name="М'ята" 
            />
            <HerbFigure 
                src="https://cdn.pixabay.com/photo/2024/09/04/21/04/ai-generated-9022872_1280.jpg" 
                alt="Розмарин" 
                name="Розмарин" 
            />
            <HerbFigure 
                src="https://cdn.mos.cms.futurecdn.net/ZNJbzZtyVwdtbVonZSvqmg-1024-80.jpg.webp" 
                alt="Чабер" 
                name="Чабер" 
            />
            <HerbFigure 
                src="https://www.irieveda.com/cdn/shop/products/irieveda-spice-blends-gluten-free-allergen-friendly-spice-32590392688818.jpg?v=1662999665&width=1445" 
                alt="Лаванда" 
                name="Лаванда" 
            />
        </div>
    </section>
  );
}

export default Flavors;
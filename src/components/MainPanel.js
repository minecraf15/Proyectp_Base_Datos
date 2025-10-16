import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faTwitter, faInstagram, faGithub } from '@fortawesome/free-brands-svg-icons';
import { faDraftingCompass, faHardHat, faChartLine, faClock, faMapMarkerAlt, faPhone } from "@fortawesome/free-solid-svg-icons";
import "./home.css";
import pack from '../img/empresa.jpg'
import pack1 from '../img/pack1.jpg'
import pack2 from '../img/pack2.jpg'
import pack3 from '../img/pack3.jpg'

const App = () => {
  return (
    <div className = "body_home">
      <header className="container_2">
        <div className="announcement_2">
          Anunciamos nuestra nueva línea de productos sostenibles. Descubre más
        </div>
        <h1 className="h1_1">Construye con Confianza y Calidad</h1>
        <p className="p_1">
          En Materiales San Ignacio, ofrecemos soluciones innovadoras para tus
          proyectos de construcción, garantizando calidad y durabilidad.
        </p>
        <div className="buttons_1">
          <button className="button_1 green-button_1">Explorar Productos</button>
          <button className="button_2 white-button_2">Conoce Más</button>
        </div>
      </header>

      <section className="second-step_1">
        <div className="left-column_1">
          <h2 >Construcción Eficiente</h2>
          <div className="improved-process_1">
            <p>Un Proceso Mejorado</p>
          </div>
          <p>
            Nos comprometemos a ofrecer un proceso de construcción sin
            complicaciones, asegurando que cada proyecto se complete a tiempo y
            dentro del presupuesto.
          </p>
          <p>
            En Materiales San Ignacio, cada material es seleccionado con
            cuidado, garantizando que cumplimos con los más altos estándares de
            calidad y sostenibilidad.
          </p>
          <div className="features_1-horizontal">
            {features.map((feature, index) => (
              <div className="feature_1" key={index}>
                <img src={feature.img} alt={feature.title} />
                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="right-column_1">
          <img src={pack} alt="Imagen de la Empresa" />
        </div>
      </section>

      <section className="step-3_1">
        <div className="title_1">
          <h2>Soluciones Innovadoras</h2>
          <div className="subtitle">
            <h3>Impulsa Tu Proyecto</h3>
          </div>
          <p>
            Descubre nuestras soluciones de construcción que se adaptan a tus
            necesidades específicas, ofreciendo innovación y eficiencia.
          </p>
        </div>
        <div className="features_1">
          {solutions.map((solution, index) => (
            <div className="feature_1" key={index}>
              <div className="icon">
                <FontAwesomeIcon icon={solution.icon} />
              </div>
              <div className="content">
                <h4>{solution.title}</h4>
                <p>{solution.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="ubicacion">
        <h2>Encuéntranos</h2>
        <p>
          Visítanos en nuestra tienda y conoce nuestra amplia gama de
          materiales de construcción.
        </p>
        <div className="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2190.052558273424!2d-89.65708066868717!3d21.159572037988223!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f55dfb34393bfe3%3A0xac433ac7d6f54039!2sMateriales%20San%20Ignacio!5e0!3m2!1ses-419!2smx!4v1740415069306!5m2!1ses-419!2smx"
            width="600" height="450" allowFullScreen="" loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"></iframe>
        </div>
      </section>

      <section className="contact-section">
        <h2>Ponte en Contacto con Nosotros</h2>
        <p>Nuestro equipo está listo para ayudarte con soluciones de construcción excepcionales.</p>
        <div className="contact-details">
          <div><FontAwesomeIcon icon={faClock} /> <span>Horario de Atención:</span> Lunes-Viernes: 9:00 am a 6:00 pm</div>
          <div><FontAwesomeIcon icon={faMapMarkerAlt} /> <span>Nuestra Dirección:</span> Avenida de la Construcción, 123, Ciudad de Progreso, 67090</div>
          <div><FontAwesomeIcon icon={faPhone} /> <span>Contáctanos:</span> +52 123 456 789 / +52 987 654 321</div>
        </div>
      </section>

      <footer className="footer_1">
        <div className="footer-links">
          <a href="#">Sobre Nosotros</a>
          <a href="#">Nuestros Productos</a>
          <a href="#">Productos Destacados</a>
          <a href="#">Testimonios</a>
          <a href="#">Contacto</a>
        </div>
        <div className="social-icons">
          <a href="#"><FontAwesomeIcon icon={faFacebookF} /></a>
          <a href="#"><FontAwesomeIcon icon={faTwitter} /></a>
          <a href="#"><FontAwesomeIcon icon={faInstagram} /></a>
          <a href="#"><FontAwesomeIcon icon={faGithub} /></a>
        </div>
        <p>&copy; 2023 Materiales San Ignacio. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
};

const features = [
  {
    img: pack1,
    title: "Materiales de Alta Calidad",
    description: "Ofrecemos una amplia gama de materiales que aseguran la resistencia y la longevidad de tus proyectos."
  },
  {
    img: pack2,
    title: "Sostenibilidad",
    description: "Comprometidos con el medio ambiente, nuestros productos son eco-amigables y sostenibles."
  },
  {
    img: pack3,
    title: "Servicio al Cliente",
    description: "Nuestro equipo está dedicado a proporcionar el mejor servicio al cliente, asegurando tu satisfacción en cada paso."
  }
];

const solutions = [
  {
    icon: faDraftingCompass,
    title: "Diseño Avanzado",
    description: "Incorpora diseños modernos que destacan en cualquier entorno."
  },
  {
    icon: faHardHat,
    title: "Ingeniería Robusta",
    description: "Construye sobre una base sólida de ingeniería de alta calidad."
  },
  {
    icon: faChartLine,
    title: "Estrategias Efectivas",
    description: "Implementa estrategias efectivas para maximizar el impacto de tu proyecto."
  }
];

export default App;

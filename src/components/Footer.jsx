import { useState } from "react";
import { NavLink } from "react-router-dom";
import Logo from "./Logo.jsx";
import { IconMail, IconInstagram, IconTikTok, IconYoutube, IconX } from "./icons.jsx";
import { navItems, socialLinks } from "../data/content.js";
import "./Footer.css";

const socialIcon = {
  instagram: IconInstagram,
  tiktok: IconTikTok,
  youtube: IconYoutube,
  x: IconX,
};

export default function Footer() {
  const [status, setStatus] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setStatus("Listo, quedaste suscrito.");
    e.target.reset();
  }

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-col footer-col--brand">
          <NavLink to="/" className="footer-logo-link">
            <Logo variant="reverse" />
          </NavLink>
          <p>Béisbol de Grandes Ligas, la Liga Mexicana de Béisbol y la Liga Mexicana del Pacífico, contado desde Guadalajara.</p>
        </div>

        <div className="footer-col">
          <h3>Menú</h3>
          <ul>
            {navItems.map((item) => (
              <li key={item.to}><NavLink to={item.to}>{item.label}</NavLink></li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3>Redes sociales</h3>
          <ul className="social-list">
            {socialLinks.map((s) => {
              const Icon = socialIcon[s.id];
              return (
                <li key={s.id}>
                  <a href={s.href} aria-label={s.label}>
                    <Icon /> <span>{s.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="footer-col footer-col--newsletter">
          <h3>No te pierdas nada</h3>
          <p>Recibe las noticias de béisbol directo a tu correo.</p>
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <label htmlFor="nl-correo" className="sr-only">Correo electrónico</label>
            <div className="newsletter-input">
              <IconMail />
              <input type="email" id="nl-correo" name="nl-correo" placeholder="tu@correo.com" required />
            </div>
            <button type="submit" className="btn btn-cereza">Suscribirme</button>
          </form>
          <p className="form-status" role="status">{status}</p>
        </div>
      </div>

      <div className="wrap footer-bottom">
        <p>© 2026 La Chica del Beis. Todos los derechos reservados.</p>
        <ul className="legal-list">
          <li><a href="#">Aviso de privacidad</a></li>
          <li><a href="#">Términos y condiciones</a></li>
        </ul>
      </div>
    </footer>
  );
}

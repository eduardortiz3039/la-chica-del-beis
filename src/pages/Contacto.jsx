import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Contacto.css";

export default function Contacto() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section className="contact-page">
      <div className="wrap contact-grid">
        <div className="contact-intro">
          <span className="section-eyebrow">Contacto</span>
          <h1>Hablemos de tu próxima colaboración</h1>
          <p>
            ¿Colaboraciones, entrevistas o cobertura de tu evento? Cuéntame los detalles y te
            respondo directo.
          </p>
        </div>

        <div className="contact-form-wrap">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="success"
                className="contact-success"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                <h3>Gracias, tu mensaje fue enviado</h3>
                <p>Te responderé pronto por correo.</p>
                <button className="btn btn-outline" onClick={() => setSent(false)}>Enviar otro mensaje</button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                className="contact-form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}
              >
                <div className="field">
                  <label htmlFor="cf-nombre">Nombre</label>
                  <input type="text" id="cf-nombre" name="nombre" required autoComplete="name" />
                </div>
                <div className="field">
                  <label htmlFor="cf-correo">Correo</label>
                  <input type="email" id="cf-correo" name="correo" required autoComplete="email" />
                </div>
                <div className="field">
                  <label htmlFor="cf-empresa">Marca o empresa (opcional)</label>
                  <input type="text" id="cf-empresa" name="empresa" autoComplete="organization" />
                </div>
                <div className="field field--full">
                  <label htmlFor="cf-mensaje">Cuéntame tu propuesta</label>
                  <textarea id="cf-mensaje" name="mensaje" rows="5" required />
                </div>
                <motion.button
                  type="submit"
                  className="btn btn-cereza field--full"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Enviar mensaje
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

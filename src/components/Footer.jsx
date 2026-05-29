import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <h2 className="footer-logo">TECNOEXPRESSGT</h2>
                        <p>Tu tienda de tecnología de confianza en Guatemala. Calidad, rapidez y el mejor servicio.</p>
                    </div>

                    <div className="footer-links">
                        <h3>Categorías</h3>
                        <ul>
                            <li>Celulares</li>
                            <li>Laptops</li>
                            <li>Audio</li>
                            <li>Gaming</li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h3>Soporte</h3>
                        <ul>
                            <li>Centro de Ayuda</li>
                            <li>Rastrear Pedido</li>
                            <li>Garantías</li>
                            <li>Contacto</li>
                        </ul>
                    </div>

                    <div className="footer-newsletter">
                        <h3>Newsletter</h3>
                        <p>Recibe ofertas exclusivas y novedades.</p>
                        <div className="newsletter-form">
                            <input type="email" placeholder="Tu correo electrónico" />
                            <button>Suscribirse</button>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2026 TECNOEXPRESSGT. Todos los derechos reservados.</p>
                    <div className="payment-methods">
                        {/* Simple representation of payment icons */}
                        <span>VISA</span>
                        <span>MasterCard</span>
                        <span>Transferencia</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

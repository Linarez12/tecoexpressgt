import React from 'react';
import './Header.css';

const Header = ({ cartCount, onCartClick, onSearch, currentUser, onAuthClick, onCategorySelect }) => {
    return (
        <header className="app-header">
            <div className="top-bar">
                <div className="container">
                    <p>TECNOEXPRESSGT: Tecnología al alcance de tu mano 🇬🇹</p>
                </div>
            </div>

            <div className="main-header">
                <div className="container header-content">
                    <div className="logo-container">
                        <img src="/logo.png" alt="TECNOEXPRESSGT" className="logo" />
                        <div className="brand-stack">
                            <span className="brand-name">TECNOEXPRESSGT</span>
                            <span className="brand-tagline">Tienda de Tecnología</span>
                        </div>
                    </div>

                    <div className="search-bar">
                        <input
                            type="text"
                            placeholder="¿Qué estás buscando hoy?"
                            onChange={(e) => onSearch(e.target.value)}
                        />
                        <button className="search-btn">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                        </button>
                    </div>

                    <div className="actions">
                        <div className="action-item" onClick={onAuthClick}>
                            <div className="icon-wrapper">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                            </div>
                            <span>{currentUser ? `Hola, ${currentUser.name.split(' ')[0]}` : 'Mi Cuenta'}</span>
                        </div>
                        <div className="action-item cart-icon" onClick={onCartClick}>
                            <div className="icon-wrapper">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                            </div>
                            <span>Carrito</span>
                        </div>
                    </div>
                </div>
            </div>

            <nav className="nav-bar">
                <div className="container nav-content">
                    <ul className="nav-links">
                        <li className="categories-trigger" onClick={() => onCategorySelect && onCategorySelect('Todos')}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                            Explorar Categorías
                        </li>
                        <li onClick={() => onCategorySelect && onCategorySelect('Todos')}>Promociones</li>
                        <li onClick={() => onCategorySelect && onCategorySelect('Celulares')}>Celulares</li>
                        <li onClick={() => onCategorySelect && onCategorySelect('Laptops')}>Laptops</li>
                        <li onClick={() => onCategorySelect && onCategorySelect('Gaming')}>Gaming</li>
                        <li onClick={() => onCategorySelect && onCategorySelect('Audio')}>Audio</li>
                    </ul>
                </div>
            </nav>
        </header>
    );
};

export default Header;

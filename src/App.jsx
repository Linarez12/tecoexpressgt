import React, { useState, useMemo, useEffect } from 'react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import CheckoutModal from './components/CheckoutModal';
import { products } from './data/products';
import './App.css';

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);

  useEffect(() => {
    const userStr = localStorage.getItem('tecno_user');
    if (userStr) setCurrentUser(JSON.parse(userStr));
  }, []);

  const addToCart = (product) => {
    setCart([...cart, { ...product, cartId: Math.random() }]);
  };

  const removeFromCart = (cartId) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === 'Todos' || p.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, activeCategory]);

  const handleCheckoutClick = () => {
    setShowCheckoutModal(true);
    setIsCartOpen(false);
  };

  const completeCheckout = (orderData) => {
    setShowCheckoutModal(false);
    setOrderSuccess(true);
    setCart([]);
    setTimeout(() => setOrderSuccess(false), 5000);
  };

  return (
    <div className="app">
      <Header
        cartCount={cart.length}
        onCartClick={() => setIsCartOpen(true)}
        onSearch={setSearchTerm}
        currentUser={currentUser}
        onAuthClick={() => {
          if (currentUser) {
            if (window.confirm('¿Quieres cerrar sesión?')) {
              localStorage.removeItem('tecno_user');
              setCurrentUser(null);
            }
          } else {
            setShowAuthModal(true);
          }
        }}
        onCategorySelect={(cat) => {
          setActiveCategory(cat);
          document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onLogin={(user) => setCurrentUser(user)}
        />
      )}

      {showCheckoutModal && (
        <CheckoutModal
          onClose={() => setShowCheckoutModal(false)}
          onComplete={completeCheckout}
          cartTotal={cartTotal}
          currentUser={currentUser}
        />
      )}

      {/* Order Success Notification */}
      {orderSuccess && (
        <div className="order-notification-toast">
          <div className="toast-content">
            <span className="icon">✅</span>
            <div>
              <h4>¡Pedido Recibido!</h4>
              <p>Gracias por tu compra en TECNOEXPRESSGT.</p>
            </div>
          </div>
        </div>
      )}

      {/* Product Modal */}
      {selectedProduct && (
        <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div className="product-modal" onClick={e => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setSelectedProduct(null)}>&times;</button>
            <div className="modal-body">
              <div className="modal-image">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(selectedProduct.brand)}+${encodeURIComponent(selectedProduct.name.split(' ')[0])}&background=0088ff&color=fff&size=500&font-size=0.1`;
                  }}
                />
              </div>
              <div className="modal-details">
                <span className="modal-brand">{selectedProduct.brand}</span>
                <h2>{selectedProduct.name}</h2>
                <div className="modal-price-box">
                  <span className="modal-price">Q{selectedProduct.price.toLocaleString()}</span>
                  {selectedProduct.originalPrice && (
                    <span className="modal-old-price">Q{selectedProduct.originalPrice.toLocaleString()}</span>
                  )}
                </div>
                <div className="modal-specs">
                  <h4>Especificaciones principales:</h4>
                  <ul>
                    <li>Garantía de 1 año con TECNOEXPRESSGT</li>
                    <li>Disponible para entrega inmediata</li>
                    <li>Compatible con todas las redes locales</li>
                  </ul>
                </div>
                <button className="cta-btn modal-add-btn" onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }}>
                  Agregar al Carrito
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="cart-drawer-overlay" onClick={() => setIsCartOpen(false)}>
          <div className="cart-drawer" onClick={e => e.stopPropagation()}>
            <div className="cart-header">
              <h2>Tu Carrito</h2>
              <button className="close-cart" onClick={() => setIsCartOpen(false)}>&times;</button>
            </div>
            <div className="cart-items">
              {cart.length === 0 ? (
                <div className="empty-cart">
                  <div className="empty-icon">🛒</div>
                  <p className="empty-cart-msg">Tu carrito está vacío.</p>
                  <button className="secondary-btn" onClick={() => setIsCartOpen(false)}>Empezar a comprar</button>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.cartId} className="cart-item">
                    <img
                      src={item.image}
                      alt={item.name}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(item.brand)}+${encodeURIComponent(item.name.split(' ')[0])}&background=0088ff&color=fff&size=500&font-size=0.1`;
                      }}
                    />
                    <div className="cart-item-info">
                      <h4>{item.name}</h4>
                      <p>Q{item.price.toLocaleString()}</p>
                    </div>
                    <button className="remove-item" onClick={() => removeFromCart(item.cartId)}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                    </button>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="cart-footer">
                <div className="cart-total">
                  <span>Total:</span>
                  <span>Q{cartTotal.toLocaleString()}</span>
                </div>
                <button className="checkout-btn" onClick={handleCheckoutClick}>Finalizar Compra</button>
              </div>
            )}
          </div>
        </div>
      )}

      <main className="main-content">
        <section className="hero">
          <div className="container">
            <div className="hero-banner">
              <div className="hero-content">
                <div className="badge">Nueva Temporada 2026</div>
                <h1>Tecnología que Impulsa tu Mundo</h1>
                <p>Encuentra lo último en Celulares, Laptops y Gaming con el respaldo de TECNOEXPRESSGT.</p>
                <div className="hero-actions">
                  <button className="cta-btn" onClick={() => document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' })}>Explorar Tienda</button>
                  <button className="cta-btn secondary-btn">Ver Ofertas</button>
                </div>
              </div>
              <div className="hero-image">
                <img src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=1200" alt="Tecnología" />
              </div>
            </div>
          </div>
        </section>

        <section className="features-strip">
          <div className="container">
            <div className="features-grid">
              <div className="feature-card">
                <span className="icon">🚚</span>
                <div>
                  <h4>Envío a todo el país</h4>
                  <p>Rápido y seguro</p>
                </div>
              </div>
              <div className="feature-card">
                <span className="icon">🛡️</span>
                <div>
                  <h4>Garantía Real</h4>
                  <p>Soporte técnico directo</p>
                </div>
              </div>
              <div className="feature-card">
                <span className="icon">💳</span>
                <div>
                  <h4>Pagos Seguros</h4>
                  <p>Visa, Cuotas y Efectivo</p>
                </div>
              </div>
              <div className="feature-card">
                <span className="icon">💬</span>
                <div>
                  <h4>Atención 24/7</h4>
                  <p>Chat en vivo</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="catalog" className="featured-products">
          <div className="container">
            <div className="section-header">
              <div>
                <h2>{activeCategory === 'Todos' ? 'Nuestros Productos' : activeCategory}</h2>
                {searchTerm && <p className="search-res">Resultados para: "{searchTerm}"</p>}
              </div>
              {activeCategory !== 'Todos' && (
                <button className="view-all" onClick={() => setActiveCategory('Todos')}>Ver todos los productos</button>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="no-results">
                <h3>No se encontraron productos.</h3>
                <button className="secondary-btn" onClick={() => { setSearchTerm(''); setActiveCategory('Todos'); }}>Limpiar filtros</button>
              </div>
            ) : (
              <div className="products-grid">
                {filteredProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    addToCart={addToCart}
                    onViewDetails={() => setSelectedProduct(product)}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="categories-grid-section">
          <div className="container">
            <div className="section-header text-center">
              <h2>Nuestras Categorías</h2>
              <p>Todo lo que buscas en un solo lugar</p>
            </div>
            <div className="categories-grid">
              {[
                { icon: '📱', label: 'Celulares' },
                { icon: '💻', label: 'Laptops' },
                { icon: '🎮', label: 'Gaming' },
                { icon: '🎧', label: 'Audio' },
                { icon: '🖥️', label: 'Monitores' },
                { icon: '⌨️', label: 'Accesorios' }
              ].map((cat, idx) => (
                <div
                  key={idx}
                  className={`category-item ${activeCategory === cat.label ? 'active' : ''}`}
                  onClick={() => {
                    setActiveCategory(cat.label);
                    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <div className="category-icon">{cat.icon}</div>
                  <span>{cat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section">
          <div className="container">
            <div className="contact-card">
              <div className="contact-info">
                <h2>¿Necesitas asesoría técnica?</h2>
                <p>Nuestros expertos están listos para ayudarte a elegir el mejor equipo para tus necesidades.</p>
                <div className="contact-methods">
                  <div className="method">
                    <span className="icon">📍</span>
                    <span>Ciudad de Guatemala</span>
                  </div>
                  <div className="method">
                    <span className="icon">📞</span>
                    <span>+502 2200-0000</span>
                  </div>
                  <div className="method">
                    <span className="icon">✉️</span>
                    <span>ventas@tecnoexpress.gt</span>
                  </div>
                </div>
              </div>
              <div className="contact-cta">
                <button className="cta-btn">Contactar por WhatsApp</button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;

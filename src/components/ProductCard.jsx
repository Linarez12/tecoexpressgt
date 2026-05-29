import React, { useState } from 'react';
import './ProductCard.css';

const ProductCard = ({ product, addToCart, onViewDetails }) => {
    const [isAdding, setIsAdding] = useState(false);

    const {
        name,
        brand,
        price,
        originalPrice,
        image,
        rating,
        reviews,
        freeShipping,
        discountLabel
    } = product;

    const handleAdd = (e) => {
        e.stopPropagation();
        setIsAdding(true);
        addToCart(product);
        setTimeout(() => setIsAdding(false), 1000);
    };

    return (
        <div className="product-card" onClick={onViewDetails}>
            {discountLabel && <div className="discount-tag">{discountLabel}</div>}

            <div className="product-image">
                <img
                    src={image}
                    alt={name}
                    loading="lazy"
                    onError={(e) => {
                        e.target.onerror = null;
                        // Generate a clean placeholder with the brand or product name if the real image fails
                        e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(brand)}+${encodeURIComponent(name.split(' ')[0])}&background=0088ff&color=fff&size=500&font-size=0.1`;
                    }}
                />
                <div className="view-overlay">Ver Detalles</div>
            </div>

            <div className="product-info">
                <div className="brand-rating">
                    <span className="product-brand">{brand}</span>
                    <div className="product-rating">
                        <span className="stars">★</span>
                        <span className="rating-val">{rating}</span>
                    </div>
                </div>

                <h3 className="product-name">{name}</h3>

                <div className="product-pricing">
                    <div className="price-container">
                        <span className="current-price">Q{price.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                        {originalPrice && (
                            <span className="original-price">Q{originalPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                        )}
                    </div>
                    {freeShipping && <span className="shipping-badge">Envío GRATIS</span>}
                </div>

                <button
                    className={`add-to-cart-btn ${isAdding ? 'success' : ''}`}
                    onClick={handleAdd}
                    disabled={isAdding}
                >
                    {isAdding ? (
                        <span className="btn-content">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                            Agregado
                        </span>
                    ) : (
                        'Agregar al Carrito'
                    )}
                </button>
            </div>
        </div>
    );
};

export default ProductCard;

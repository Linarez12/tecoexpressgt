import React, { useState } from 'react';
import { guatemalaLocations, departments } from '../data/guatemalaLocation';
import './CheckoutModal.css';

const CheckoutModal = ({ onClose, onComplete, cartTotal, currentUser }) => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: currentUser?.name || '',
        phone: '',
        address: '',
        department: 'Guatemala',
        municipality: 'Ciudad de Guatemala',
        paymentMethod: 'card'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleDepartmentChange = (e) => {
        const dept = e.target.value;
        setFormData({
            ...formData,
            department: dept,
            municipality: guatemalaLocations[dept][0]
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (step === 1) {
            setStep(2);
        } else {
            // Complete order
            onComplete(formData);
        }
    };

    return (
        <div className="checkout-overlay" onClick={onClose}>
            <div className="checkout-modal" onClick={e => e.stopPropagation()}>
                <button className="close-checkout" onClick={onClose}>&times;</button>

                <div className="checkout-header">
                    <h2>Finalizar Compra</h2>
                    <div className="checkout-steps">
                        <div className={`step ${step >= 1 ? 'active' : ''}`}>1. Envío</div>
                        <div className="step-divider"></div>
                        <div className={`step ${step >= 2 ? 'active' : ''}`}>2. Pago</div>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="checkout-form">
                    {step === 1 && (
                        <div className="checkout-section fade-in">
                            <h3>Datos de Envío</h3>

                            <div className="form-group">
                                <label>Nombre Completo</label>
                                <input required type="text" name="name" value={formData.name} onChange={handleChange} />
                            </div>

                            <div className="form-group">
                                <label>Teléfono</label>
                                <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Ej. 5555 5555" />
                            </div>

                            <div className="form-group">
                                <label>Dirección de Entrega</label>
                                <input required type="text" name="address" value={formData.address} onChange={handleChange} placeholder="Calle, Avenida, Zona..." />
                            </div>

                            <div className="card-row">
                                <div className="form-group">
                                    <label>Departamento</label>
                                    <select name="department" value={formData.department} onChange={handleDepartmentChange} className="checkout-select">
                                        {departments.map(dept => (
                                            <option key={dept} value={dept}>{dept}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>Municipio</label>
                                    <select name="municipality" value={formData.municipality} onChange={handleChange} className="checkout-select">
                                        {guatemalaLocations[formData.department].map(muni => (
                                            <option key={muni} value={muni}>{muni}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="checkout-section fade-in">
                            <h3>Método de Pago</h3>

                            <div className="payment-options">
                                <label className={`payment-card ${formData.paymentMethod === 'card' ? 'selected' : ''}`}>
                                    <input type="radio" name="paymentMethod" value="card" checked={formData.paymentMethod === 'card'} onChange={handleChange} />
                                    <span className="payment-icon">💳</span>
                                    <div className="payment-info">
                                        <h4>Tarjeta de Crédito / Débito</h4>
                                        <p>Pago seguro en línea</p>
                                    </div>
                                </label>

                                <label className={`payment-card ${formData.paymentMethod === 'cash' ? 'selected' : ''}`}>
                                    <input type="radio" name="paymentMethod" value="cash" checked={formData.paymentMethod === 'cash'} onChange={handleChange} />
                                    <span className="payment-icon">🚚</span>
                                    <div className="payment-info">
                                        <h4>Pago contra Entrega</h4>
                                        <p>Paga al recibir tu producto en efectivo</p>
                                    </div>
                                </label>
                            </div>

                            {formData.paymentMethod === 'card' && (
                                <div className="card-details fade-in">
                                    <div className="form-group">
                                        <label>Número de Tarjeta</label>
                                        <input required type="text" placeholder="0000 0000 0000 0000" maxLength="19" />
                                    </div>
                                    <div className="card-row">
                                        <div className="form-group">
                                            <label>Vencimiento</label>
                                            <input required type="text" placeholder="MM/YY" maxLength="5" />
                                        </div>
                                        <div className="form-group">
                                            <label>CVV</label>
                                            <input required type="text" placeholder="123" maxLength="4" />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    <div className="checkout-footer">
                        <div className="checkout-total">
                            Total a pagar: <span>Q{cartTotal.toLocaleString()}</span>
                        </div>
                        <div className="checkout-actions">
                            {step === 2 && (
                                <button type="button" className="secondary-btn back-btn" onClick={() => setStep(1)}>
                                    Volver
                                </button>
                            )}
                            <button type="submit" className="cta-btn checkout-btn">
                                {step === 1 ? 'Continuar al Pago' : 'Confirmar Pedido'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CheckoutModal;

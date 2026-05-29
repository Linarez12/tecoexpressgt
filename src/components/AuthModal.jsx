import React, { useState } from 'react';
import './AuthModal.css';

const AuthModal = ({ onClose, onLogin }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        const usersStr = localStorage.getItem('tecno_users');
        const users = usersStr ? JSON.parse(usersStr) : [];

        if (isLogin) {
            const user = users.find(u => u.email === email && u.password === password);
            if (user) {
                localStorage.setItem('tecno_user', JSON.stringify(user));
                onLogin(user);
                onClose();
            } else {
                setError('Correo o contraseña incorrectos.');
            }
        } else {
            if (users.find(u => u.email === email)) {
                setError('El correo ya está registrado.');
                return;
            }
            const newUser = { name, email, password };
            users.push(newUser);
            localStorage.setItem('tecno_users', JSON.stringify(users));
            localStorage.setItem('tecno_user', JSON.stringify(newUser));
            onLogin(newUser);
            onClose();
        }
    };

    return (
        <div className="auth-overlay" onClick={onClose}>
            <div className="auth-modal" onClick={e => e.stopPropagation()}>
                <button className="close-auth" onClick={onClose}>&times;</button>
                <h2>{isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'}</h2>

                {error && <div className="auth-error">{error}</div>}

                <form onSubmit={handleSubmit}>
                    {!isLogin && (
                        <div className="form-group">
                            <label>Nombre Completo</label>
                            <input
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Juan Pérez"
                            />
                        </div>
                    )}

                    <div className="form-group">
                        <label>Correo Electrónico</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="juan@ejemplo.com"
                        />
                    </div>

                    <div className="form-group">
                        <label>Contraseña</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Ingresa tu contraseña"
                        />
                    </div>

                    <button type="submit" className="cta-btn auth-btn">
                        {isLogin ? 'Ingresar' : 'Registrarme'}
                    </button>
                </form>

                <div className="auth-switch">
                    {isLogin ? '¿No tienes cuenta? ' : '¿Ya tienes cuenta? '}
                    <span onClick={() => setIsLogin(!isLogin)}>
                        {isLogin ? 'Regístrate aquí' : 'Inicia Sesión'}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default AuthModal;

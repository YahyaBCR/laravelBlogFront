import { useState } from 'react';
import api from '../api/axios';

function Login({ setIsAuthenticated }) {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('/login', {
                email: email,
                password: password,
            });
            localStorage.setItem('token', response.data.token);
            setIsAuthenticated(true);

        } catch (error) {
            if (error.response) {
                console.log(error.response.data);
                alert('Email ou mot de passe incorrect');
            } else {
                console.log(error.message);
                alert('Erreur de connexion au serveur');
            }
        }
    };

    return (
        <div className="card">
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button type="submit">Login</button>
            </form>
        </div>
    );
}

export default Login;
import { useState } from 'react';
import api from '../api/axios';

function Register() {

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post('/register', {
                name: name,
                email: email,
                password: password,
            });

            console.log(response.data);
            alert('account created succesfully');

        } catch (error) {
            console.log(error.response.data);
            alert('Error !!!!!!!!!');
        }
    };
    return (
        <div className="card">
            <h2>Register</h2>
            <form onSubmit={handleRegister}>
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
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
                <button type="submit">Register</button>
            </form>
        </div>
    );
}

export default Register;
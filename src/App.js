import { useState } from 'react';
import './App.css';
import Register from './components/Register';
import Login from './components/Login';
import PostList from './components/PostList';

function App() {

    const [page, setPage] = useState('register');
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem('token');
        setIsAuthenticated(false);
        setPage('register');
    };

    if (isAuthenticated) {
        return (
            <div>
                <h1>Blog <span>App</span></h1>
                <div className="posts-container">
                    <div className="posts-header">
                        <h2>Articles</h2>
                        <button className="logout-btn" onClick={handleLogout}>
                            Logout
                        </button>
                    </div>
                    <PostList />
                </div>
            </div>
        );
    }

    return (
        <div>
            <h1>Blog <span>App</span></h1>
            <div className="container">
                {page === 'register' ? (
                    <Register />
                ) : (
                    <Login setIsAuthenticated={setIsAuthenticated} />
                )}
                <div style={{ textAlign: 'center', marginTop: '16px' }}>
                    {page === 'register' ? (
                        <p>
                            Already have an account ?{' '}
                            <span className="link" onClick={() => setPage('login')}>
                                Login
                            </span>
                        </p>
                    ) : (
                        <p>
                            No account ?{' '}
                            <span className="link" onClick={() => setPage('register')}>
                                Register
                            </span>
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default App;
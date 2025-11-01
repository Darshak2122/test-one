import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Logout = ({ setIsAuthenticated }) => {
    const navigate = useNavigate();

    useEffect(() => {
        // Clear auth state
        setIsAuthenticated(false);

        // Optionally clear any saved tokens (if you store in localStorage)
        // localStorage.removeItem('authToken');

        // Redirect to login, replacing history so user can’t go “Back”
        navigate('/login', { replace: true });
    }, [navigate, setIsAuthenticated]);

    return (
        <div>
            <h2>Logging out...</h2>
        </div>
    );
};

export default Logout;

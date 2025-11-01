import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        navigate('/logout');
    };

    return (
        <>
            <h1>Dashboard</h1>
            <button onClick={handleLogout}>Logout</button>
        </>
    );
};

export default Dashboard;

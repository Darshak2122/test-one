import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './componet/Login';
import Logout from './componet/Logout';
import Dashboard from './componet/Dashboard';
import PrivateRoute from './PrivateRoute ';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <Routes>
      <Route
        path="/login"
        element={
          isAuthenticated ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Login setIsAuthenticated={setIsAuthenticated} />
          )
        }
      />

      <Route path="/dashboard" element={<Dashboard />} />

      <Route
        element={<PrivateRoute isAuthenticated={isAuthenticated} />}
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route
          path="/logout"
          element={<Logout setIsAuthenticated={setIsAuthenticated} />}
        />
      </Route>

      <Route path="/" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;


import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import PublicRoute from './components/PublicRoute';

import Dashboard from './components/Dashboard';
import LoginScreen from './components/LoginScreen';
import SignupScreen from './components/SignupScreen';
import InventoryList from './components/InventoryList';
import ComponentList from './components/ComponentList';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Ruta por defecto */}
            <Route path="/" element={<Navigate to="/login" replace />} />

            <Route
              path="/login"
              element={<PublicRoute><LoginScreen /></PublicRoute>}
            />
            <Route
              path="/signup"
              element={<PublicRoute><SignupScreen /></PublicRoute>}
            />
            <Route
              path="/dashboard"
              element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
            />

            {/* Rutas consistentes en minúsculas */}
            <Route
              path="/inventario"
              element={<ProtectedRoute><InventoryList /></ProtectedRoute>}
            />
            <Route
              path="/componentes"
              element={<ProtectedRoute><ComponentList /></ProtectedRoute>}
            />

            {/* Ruta 404 */}
            <Route path="*" element={<div>404 - Página no encontrada</div>} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;


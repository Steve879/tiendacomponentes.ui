import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { useEffect } from "react"

const Layout = ({ children }) => {
    const navigate = useNavigate()
    const { user, logout, validateToken } = useAuth()

    useEffect(() => {
        const interval = setInterval(() => {
            if (!validateToken()) {
                clearInterval(interval);
            }
        }, 60000);

        validateToken();

        return () => clearInterval(interval);
    }, [validateToken]);

    const handleLogout = () => {
        logout();
        navigate("/login");
    }

    return (
        <div className="min-h-screen bg-green-100"> {/* Verde claro de fondo */}
            <div className="bg-green-200 shadow-lg"> {/* Encabezado en verde más fuerte */}
                <div className="max-w-6xl mx-auto px-4">
                    <div className="flex justify-between items-center py-4 border-b border-green-300">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-800">
                                ¡Bienvenido a Components Shop!
                            </h1>
                            <p className="text-gray-700">
                                Hola {`${user.firstname} ${user.lastname}`}
                            </p>
                        </div>
                        <button 
                            className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors"
                            onClick={handleLogout}
                        >
                            Cerrar Sesión
                        </button>
                    </div>

                    <nav className="py-4">
                        <ul className="flex space-x-8">
                            <li>
                                <button 
                                    className="flex items-center px-4 py-2 text-gray-800 hover:text-green-900 hover:bg-green-300 rounded-md transition-colors font-medium"
                                    onClick={() => navigate('/dashboard')}
                                >
                                    <span className="mr-2">🏠</span>
                                    Inicio
                                </button>
                            </li>
                            <li>
                                <button 
                                    className="flex items-center px-4 py-2 text-gray-800 hover:text-green-900 hover:bg-green-300 rounded-md transition-colors font-medium"
                                    onClick={() => navigate('/Componentes')}
                                >
                                    <span className="mr-2">🔧</span>
                                    Componentes
                                </button>
                            </li>
                            <li>
                                <button 
                                    className="flex items-center px-4 py-2 text-gray-800 hover:text-green-900 hover:bg-green-300 rounded-md transition-colors font-medium"
                                    onClick={() => navigate('/Inventario')}
                                >
                                    <span className="mr-2">📦</span>
                                    Inventario
                                </button>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 py-8">
                {children}
            </div>
        </div>
    )
}

export default Layout

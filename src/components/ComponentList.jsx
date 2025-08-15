import { useState, useEffect } from 'react';
import { componentService } from '../services';
import { useAuth } from '../context/AuthContext';
import Layout from './Layout';
import ComponentForm from './ComponentForm';

const ComponentList = () => {
    const [components, setComponents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editingComponent, setEditingComponent] = useState(null);
    const [successMessage, setSuccessMessage] = useState('');
    const { validateToken } = useAuth();

    useEffect(() => { loadData(); }, []);

    const loadData = async () => {
        if (!validateToken()) return;
        try {
            setLoading(true);
            setError('');
            const data = await componentService.getAll();
            setComponents(data);
        } catch (err) {
            console.error('Error al cargar componentes:', err);
            setError(err.message || 'Error al cargar componentes');
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = () => {
        setEditingComponent(null);
        setShowForm(true);
    };

    const handleEdit = (component) => {
        setEditingComponent(component);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("¿Seguro que quieres eliminar este componente?")) return;
        try {
            await componentService.deactivate(id);
            setComponents(components.filter(c => c.id !== id));
            setSuccessMessage("Componente eliminado exitosamente");
        } catch (err) {
            console.error("Error al eliminar el componente:", err);
            setError(err.message || "Error al eliminar el componente");
        }
    };

    const handleFormSuccess = async (savedComponent, isEdit = false) => {
        await loadData();
        setSuccessMessage(isEdit ? 'Componente actualizado' : 'Componente creado');
        setShowForm(false);
        setEditingComponent(null);
    };

    const handleFormCancel = () => {
        setShowForm(false);
        setEditingComponent(null);
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="text-lg text-gray-600">Cargando componentes...</div>
            </div>
        );
    }

    return (
        <Layout>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Componentes</h1>
                <button
                    onClick={handleCreate}
                    className="bg-yellow-400 hover:bg-yellow-500 text-black font-medium py-2 px-4 rounded-md transition-colors"
                >
                    + Nuevo Componente
                </button>
            </div>

            {successMessage && (
                <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-md">
                    <div className="flex items-center">
                        <span className="mr-2">✅</span>
                        <span>{successMessage}</span>
                    </div>
                </div>
            )}

            {error && (
                <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md">
                    <div className="flex items-center">
                        <span className="mr-2">❌</span>
                        <span>{error}</span>
                    </div>
                </div>
            )}

            <div className="bg-white shadow-md rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Descripción</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ubicación</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Costo Unitario</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Precio Total</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Imagen</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {components.length === 0 ? (
                            <tr>
                                <td colSpan="8" className="px-6 py-4 text-center text-gray-500">
                                    No hay componentes registrados
                                </td>
                            </tr>
                        ) : (
                            components.map((c) => (
                                <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{c.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{c.description}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{c.stock}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{c.location}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">L. {c.cost_per_unit}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">L. {c.total_price}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        <img src={c.image} alt={c.name} className="h-12 w-12 object-cover rounded"/>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button
                                            onClick={() => handleEdit(c)}
                                            className="text-yellow-400 hover:text-yellow-600 mr-2"
                                        >
                                            Editar
                                        </button>
                                        <button
                                            onClick={() => handleDelete(c.id)}
                                            className="text-red-600 hover:text-red-900"
                                        >
                                            Eliminar
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {showForm && (
                <ComponentForm
                    item={editingComponent}
                    onSuccess={handleFormSuccess}
                    onCancel={handleFormCancel}
                />
            )}
        </Layout>
    );
};

export default ComponentList;

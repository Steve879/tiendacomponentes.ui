import { useState, useEffect } from 'react';
import { inventoryService } from '../services';
import { useAuth } from '../context/AuthContext';
import Layout from './Layout';
import InventoryForm from './InventoryForm';

const InventoryList = () => {
    const [inventories, setInventories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [successMessage, setSuccessMessage] = useState('');
    const { validateToken } = useAuth();

    useEffect(() => {
        loadInventories();
    }, []);

    const loadInventories = async () => {
        if (!validateToken()) return;
        try {
            setLoading(true);
            setError('');
            const data = await inventoryService.getAll();
            setInventories(data);
        } catch (err) {
            console.error(err);
            setError(err.message || 'Error al cargar inventarios');
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = () => {
        setEditingItem(null);
        setShowForm(true);
    };

    const handleEdit = (item) => {
        setEditingItem(item);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('¿Seguro que deseas eliminar este inventario?')) return;
        try {
            await inventoryService.deactivate(id); // 🔹 cambio hecho aquí
            setInventories(inventories.filter(i => i.id !== id));
            setSuccessMessage('Inventario eliminado exitosamente');
            setTimeout(() => setSuccessMessage(''), 3000);
        } catch (err) {
            console.error(err);
            setError(err.message || 'Error al eliminar inventario');
        }
    };

    const handleFormSuccess = async (savedItem, isEdit) => {
        await loadInventories();
        setSuccessMessage(isEdit ? 'Inventario actualizado' : 'Inventario creado');
        setShowForm(false);
        setEditingItem(null);
        setTimeout(() => setSuccessMessage(''), 3000);
    };

    const handleFormCancel = () => {
        setShowForm(false);
        setEditingItem(null);
    };

    if (loading) return <div className="flex justify-center items-center min-h-screen">Cargando inventarios...</div>;

    return (
        <Layout>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Inventario</h1>
                <button
                    onClick={handleCreate}
                    className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-md transition-colors"
                >
                    + Nuevo Inventario
                </button>
            </div>

            {successMessage && (
                <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-md">
                    {successMessage}
                </div>
            )}

            {error && (
                <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md">
                    {error}
                </div>
            )}

            <div className="bg-white shadow-md rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ubicación</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Costo Unitario</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Precio Total</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha Entrada</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha Salida</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Imagen</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {inventories.length === 0 ? (
                            <tr>
                                <td colSpan="9" className="px-6 py-4 text-center text-gray-500">
                                    No hay inventarios registrados
                                </td>
                            </tr>
                        ) : (
                            inventories.map(item => (
                                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap">{item.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">{item.location}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">{item.stock}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">{item.cost_per_unit}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">{item.total_price}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">{item.entry_date}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">{item.exit_date}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        {item.image ? <img src={item.image} alt={item.name} className="h-10 w-10 object-cover rounded" /> : 'No hay imagen'}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button onClick={() => handleEdit(item)} className="text-yellow-400 hover:text-yellow-600 mr-2">Editar</button>
                                        <button onClick={() => handleDelete(item.id)} className="text-red-600 hover:text-red-900">Eliminar</button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {showForm && (
                <InventoryForm
                    item={editingItem}
                    onSuccess={handleFormSuccess}
                    onCancel={handleFormCancel}
                />
            )}
        </Layout>
    );
};

export default InventoryList;


import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { inventoryService } from '../services';
import { API_BASE_URL, handleResponse } from '../services/api';

const InventoryForm = ({ item, onSuccess, onCancel }) => {
    const [formData, setFormData] = useState({
        name: item?.name || '',
        description: item?.description || '',
        stock: item?.stock || '',
        location: item?.location || '',
        entry_date: item?.entry_date || '',
        exit_date: item?.exit_date || '',
        cost_per_unit: item?.cost_per_unit || '',
        total_price: item?.total_price || '',
        image: item?.image || ''
    });

    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { validateToken } = useAuth();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (error) setError('');
    };

    const handleSubmit = async () => {
        if (isSubmitting) return;
        if (!validateToken()) return;

        // Validaciones básicas
        if (!formData.name.trim()) return setError('El nombre es requerido');
        if (!formData.description.trim()) return setError('La descripción es requerida');
        if (!formData.stock || isNaN(formData.stock) || formData.stock < 0) return setError('El stock debe ser un número válido mayor o igual a 0');
        if (!formData.location.trim()) return setError('La ubicación es requerida');
        if (!formData.entry_date.trim()) return setError('La fecha de entrada es requerida');
        if (!formData.cost_per_unit || isNaN(formData.cost_per_unit) || formData.cost_per_unit < 0) return setError('El costo unitario debe ser un número válido mayor o igual a 0');
        if (!formData.total_price || isNaN(formData.total_price) || formData.total_price < 0) return setError('El precio total debe ser un número válido mayor o igual a 0');
        if (!formData.image.trim()) return setError('La URL de la imagen es requerida');

        // Validación de formato de imagen
        const urlPattern = /^(https?:\/\/[^\s]+)$/;
        if (!urlPattern.test(formData.image)) {
            return setError('La URL de la imagen no es válida');
        }

        setIsSubmitting(true);
        setError('');

        try {
            let savedItem;
            let isEdit = false;

            if (item) {
                savedItem = await inventoryService.update(item.id, formData);
                if (!savedItem) savedItem = { ...item, ...formData };
                isEdit = true;
            } else {
                savedItem = await inventoryService.create(formData);
                if (!savedItem) savedItem = { id: Date.now(), ...formData };
            }

            if (typeof onSuccess === 'function') {
                onSuccess(savedItem, isEdit);
            }
        } catch (err) {
            console.error('Error al guardar:', err);
            setError(err.message || 'Error al guardar el inventario');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !isSubmitting) handleSubmit();
        if (e.key === 'Escape' && typeof onCancel === 'function') onCancel();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full">
                <div className="p-6">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">
                        {item ? 'Editar Inventario' : 'Nuevo Inventario'}
                    </h2>

                    {error && (
                        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md">
                            <div className="flex items-center">
                                <span className="mr-2">❌</span>
                                <span>{error}</span>
                            </div>
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input type="text" name="name" placeholder="Nombre *" value={formData.name} onChange={handleChange} onKeyDown={handleKeyPress} className="border p-2 rounded w-full" />
                        <input type="text" name="location" placeholder="Ubicación *" value={formData.location} onChange={handleChange} onKeyDown={handleKeyPress} className="border p-2 rounded w-full" />
                        <input type="number" name="stock" placeholder="Stock *" value={formData.stock} onChange={handleChange} onKeyDown={handleKeyPress} className="border p-2 rounded w-full" />
                        <input type="number" name="cost_per_unit" placeholder="Costo Unitario *" value={formData.cost_per_unit} onChange={handleChange} onKeyDown={handleKeyPress} className="border p-2 rounded w-full" />
                        <input type="number" name="total_price" placeholder="Precio Total *" value={formData.total_price} onChange={handleChange} onKeyDown={handleKeyPress} className="border p-2 rounded w-full" />
                        <input type="date" name="entry_date" placeholder="Fecha de Entrada *" value={formData.entry_date} onChange={handleChange} onKeyDown={handleKeyPress} className="border p-2 rounded w-full" />
                        <input type="date" name="exit_date" placeholder="Fecha de Salida" value={formData.exit_date} onChange={handleChange} onKeyDown={handleKeyPress} className="border p-2 rounded w-full" />
                        <input type="url" name="image" placeholder="URL de Imagen *" value={formData.image} onChange={handleChange} onKeyDown={handleKeyPress} className="border p-2 rounded w-full" />
                        <textarea name="description" placeholder="Descripción *" value={formData.description} onChange={handleChange} onKeyDown={handleKeyPress} className="border p-2 rounded w-full md:col-span-2" />
                    </div>

                    <div className="flex justify-end space-x-3 mt-6">
                        <button
                            type="button"
                            onClick={typeof onCancel === 'function' ? onCancel : undefined}
                            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
                            disabled={isSubmitting}
                        >
                            Cancelar
                        </button>
                        <button
                            type="button"
                            onClick={handleSubmit}
                            disabled={isSubmitting}
                            className="px-4 py-2 text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-md disabled:opacity-50 transition-colors"
                        >
                            {isSubmitting ? 'Guardando...' : 'Guardar'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InventoryForm;



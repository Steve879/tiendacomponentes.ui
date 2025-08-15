import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ComponentForm = () => {
    const { token } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        id_pago: "",
        id_category: "",
        name: "",
        description: "",
        entry_date: "",
        exit_date: "",
        cost_per_unit: "",
        discount: "",
        image: ""
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        try {
            const response = await fetch("http://tiendadecomponentes-api-production.up.railway.app/components", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                const errData = await response.json();
                throw new Error(errData.detail || "Error al crear componente");
            }

            setSuccess("¡Componente creado correctamente!");
            setTimeout(() => navigate("/catalog-types"), 1500);
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="max-w-3xl mx-auto p-6 bg-green-50 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-green-800 mb-6">Crear Componente</h2>

            {error && <p className="bg-red-100 text-red-700 p-2 rounded mb-4">{error}</p>}
            {success && <p className="bg-green-100 text-green-700 p-2 rounded mb-4">{success}</p>}

            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    type="text"
                    name="id_pago"
                    value={formData.id_pago}
                    onChange={handleChange}
                    placeholder="ID Pago"
                    className="w-full p-2 border rounded"
                />

                <input
                    type="text"
                    name="id_category"
                    value={formData.id_category}
                    onChange={handleChange}
                    placeholder="ID Categoría"
                    className="w-full p-2 border rounded"
                />

                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Nombre del componente"
                    className="w-full p-2 border rounded"
                    required
                />

                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Descripción del componente"
                    className="w-full p-2 border rounded"
                    required
                />

                <input
                    type="date"
                    name="entry_date"
                    value={formData.entry_date}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    required
                />

                <input
                    type="date"
                    name="exit_date"
                    value={formData.exit_date}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                />

                <input
                    type="number"
                    name="cost_per_unit"
                    value={formData.cost_per_unit}
                    onChange={handleChange}
                    placeholder="Costo por unidad"
                    className="w-full p-2 border rounded"
                    required
                />

                <input
                    type="number"
                    name="discount"
                    value={formData.discount}
                    onChange={handleChange}
                    placeholder="Descuento (%)"
                    className="w-full p-2 border rounded"
                    required
                />

                <input
                    type="text"
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                    placeholder="URL de la imagen"
                    className="w-full p-2 border rounded"
                    required
                />

                <button
                    type="submit"
                    className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition"
                >
                    Guardar Componente
                </button>
            </form>
        </div>
    );
};

export default ComponentForm;

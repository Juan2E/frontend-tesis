import React, { useState } from "react";
import { 
    modalOverlayStyle, 
    modalContentStyle, 
    closeButtonStyle, 
    labelStyle, 
    inputStyle, 
    submitButtonStyle 
} from './CardComponents'; // Importar estilos del archivo de componentes

// URL base de tu API de Spring Boot
// NOTA: Idealmente esto debería ser una variable de entorno o importada desde un archivo de configuración.
const API_BASE_URL = "http://localhost:8080/api"; 

// --- Componente Modal para Crear Grupo ---

export default function CreateGroupModal({ isVisible, onClose, onCreate }) {
    const [nombre, setNombre] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setIsLoading(true);

        // Validaciones básicas
        if (!nombre || !descripcion) {
            setError("Ambos campos son obligatorios.");
            setIsLoading(false);
            return;
        }

        try {
            await onCreate({ nombre, descripcion });
            // Limpiar y cerrar al éxito
            setNombre('');
            setDescripcion('');
            onClose();
        } catch (err) {
            // Manejar errores de la API 
            setError(err.message || "Error al crear el grupo.");
        } finally {
            setIsLoading(false);
        }
    };

    if (!isVisible) return null;

    return (
        <div style={modalOverlayStyle}>
            <div style={modalContentStyle}>
                <button onClick={onClose} style={closeButtonStyle}>&times;</button>
                <h2 style={{ marginBottom: "20px", fontSize: "20px" }}>Crear Nuevo Grupo</h2>
                
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: "15px" }}>
                        <label style={labelStyle}>Nombre del Grupo:</label>
                        <input 
                            type="text" 
                            value={nombre} 
                            onChange={(e) => setNombre(e.target.value)}
                            style={inputStyle}
                            required
                        />
                    </div>
                    <div style={{ marginBottom: "20px" }}>
                        <label style={labelStyle}>Descripción:</label>
                        <textarea 
                            value={descripcion} 
                            onChange={(e) => setDescripcion(e.target.value)}
                            style={{ ...inputStyle, height: '80px' }}
                            required
                        />
                    </div>

                    {error && <p style={{ color: 'red', marginBottom: '15px' }}>{error}</p>}

                    <button 
                        type="submit" 
                        disabled={isLoading} 
                        style={submitButtonStyle(isLoading)}
                    >
                        {isLoading ? 'Creando...' : 'Crear Grupo'}
                    </button>
                </form>
            </div>
        </div>
    );
}
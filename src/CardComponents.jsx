import React from 'react';

// --- Componentes Reutilizables ---

export function MetricCard({ title, value }) {
    return (
        <div style={metricCardStyle}>
            <h3 style={metricTitleStyle}>
                {title}
            </h3>
            <p style={metricValueStyle}>
                {value}
            </p>
        </div>
    );
}

// MODIFICACIÓN EN GRUPOCARD para la lógica de unirse
export function GrupoCard({ idGrupo, titulo, descripcion, miembros, progreso, esEmpleado, empleadoYaEnGrupo, onJoinGroup }) {
    
    // Solo se muestra el botón si es EMPLEADO y NO se ha unido a un grupo aún.
    const showJoinButton = esEmpleado && !empleadoYaEnGrupo;

    return (
        <div style={grupoCardStyle}>
            <h3 style={grupoTitleStyle}>
                {titulo}
            </h3>
            <p style={grupoDescriptionStyle}>
                {descripcion || "Sin descripción."}
            </p>

            <div style={{ marginBottom: "15px" }}>
                <p style={progressLabelStyle}>Miembros (Mock):</p>
                {miembros.map((miembro, index) => (
                    <div key={index} style={miembroItemStyle}>
                        • {miembro}
                    </div>
                ))}
            </div>
            
            <div>
                <div style={progressHeaderStyle}>
                    <span style={progressLabelStyle}>Progreso :</span>
                    <span style={progressValueStyle}>
                        {progreso}%
                    </span>
                </div>
                <div style={progressBarContainerStyle}>
                    <div 
                        style={{ ...progressBarFillStyle, width: `${progreso}%` }}
                    />
                </div>
            </div>

            {/* Botón de UNIRSE */}
            {showJoinButton && (
                <button 
                    onClick={() => onJoinGroup(idGrupo)}
                    style={{ 
                        ...primaryButtonStyle, 
                        marginTop: '15px', 
                        width: '100%',
                        backgroundColor: primaryButtonStyle.background, 
                        cursor: 'pointer',
                    }}
                >
                    Unirse a este Grupo
                </button>
            )}

            {empleadoYaEnGrupo && esEmpleado && (
                 <p style={{ marginTop: '15px', color: '#10b981', textAlign: 'center', fontSize: '14px', fontWeight: 'bold' }}>
                    ✅ Ya estás en un grupo.
                </p>
            )}

        </div>
    );
}


// --- Estilos CSS (Definidos como constantes para mayor claridad) ---

export const mainContainerStyle = {
    height: "100vh",
    width: "100vw",
    background: "#f9fafb",
    padding: "30px",
    overflowY: "auto",
};

export const titleStyle = { 
    fontSize: "28px", 
    marginBottom: "5px", 
    fontWeight: "bold" 
};

export const subtitleStyle = { 
    color: "#666", 
    fontSize: "16px", 
    marginBottom: "20px" 
};

export const sectionTitleStyle = { 
    fontSize: "20px", 
    marginBottom: "15px", 
    fontWeight: "600" 
};

export const sectionSubtitleStyle = { 
    color: "#666", 
    marginBottom: "15px", 
    fontSize: "14px" 
};

export const buttonGroupStyle = { 
    display: "flex", 
    gap: "15px", 
    flexWrap: "wrap" 
};

export const buttonBase = {
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    transition: "background 0.2s"
};

export const primaryButtonStyle = {
    ...buttonBase,
    background: "#3b82f6",
    color: "white",
};

export const secondaryButtonStyle = {
    ...buttonBase,
    background: "#f3f4f6",
    color: "#333",
};

export const logoutButtonStyle = {
    ...buttonBase,
    background: "#ef4444",
    color: "white",
    marginLeft: 'auto'
};

export const separatorStyle = {
    height: "1px",
    background: "#e5e7eb",
    margin: "20px 0"
};

export const metricGridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    marginBottom: "30px",
};

export const metricCardStyle = {
    background: "#fff",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
    textAlign: "center"
};

export const metricTitleStyle = { 
    fontSize: "14px", 
    color: "#666", 
    marginBottom: "10px" 
};

export const metricValueStyle = { 
    fontSize: "24px", 
    fontWeight: "bold", 
    color: "#333" 
};

export const grupoGridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "20px",
};

export const grupoCardStyle = {
    background: "#fff",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
    border: "1px solid #e5e7eb"
};

export const grupoTitleStyle = {
    fontSize: "16px",
    fontWeight: "600",
    marginBottom: "5px",
    color: "#333"
};

export const grupoDescriptionStyle = {
    fontSize: "13px",
    marginBottom: "15px",
    color: "#999"
};

export const miembroItemStyle = {
    fontSize: "14px",
    color: "#666",
    marginBottom: "5px"
};

export const progressHeaderStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "5px"
};

export const progressLabelStyle = { 
    fontSize: "14px", 
    color: "#666" 
};

export const progressValueStyle = { 
    fontSize: "14px", 
    fontWeight: "600", 
    color: "#333" 
};

export const progressBarContainerStyle = {
    width: "100%",
    height: "8px",
    background: "#f3f4f6",
    borderRadius: "4px",
    overflow: "hidden"
};

export const progressBarFillStyle = {
    height: "100%",
    background: "#3b82f6",
    borderRadius: "4px"
};

// --- Estilos para el Modal ---
export const modalOverlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
};

export const modalContentStyle = {
    backgroundColor: '#fff',
    padding: '30px',
    borderRadius: '12px',
    width: '90%',
    maxWidth: '450px',
    boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
    position: 'relative',
};

export const closeButtonStyle = {
    position: 'absolute',
    top: '10px',
    right: '10px',
    border: 'none',
    background: 'transparent',
    fontSize: '20px',
    cursor: 'pointer',
    color: '#999'
};

export const labelStyle = {
    display: 'block',
    marginBottom: '5px',
    fontWeight: '500',
    color: '#333'
};

export const inputStyle = {
    width: '100%',
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '6px',
    boxSizing: 'border-box'
};

export const submitButtonStyle = (isLoading) => ({
    ...primaryButtonStyle,
    width: '100%',
    padding: '12px',
    opacity: isLoading ? 0.7 : 1,
    cursor: isLoading ? 'not-allowed' : 'pointer'
});
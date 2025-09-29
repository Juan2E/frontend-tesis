import { useEffect } from "react";

export default function InicioJefe({ handleLogout }) {
  // Intenta obtener el objeto de usuario del almacenamiento local
  const usuario = JSON.parse(localStorage.getItem("usuario")) || {};

  useEffect(() => {
    // Si no hay un usuario en el almacenamiento local, cierra la sesión automáticamente
    if (!usuario.usuario) {
      handleLogout();
    }
  }, [usuario.usuario, handleLogout]);

  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f4f6f8",
    padding: "20px",
  };

  const contentBoxStyle = {
    background: "white",
    padding: "40px 60px",
    borderRadius: "15px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
    maxWidth: "500px",
    width: "100%",
  };

  const titleStyle = {
    fontSize: "2.5rem",
    color: "#333",
    marginBottom: "10px",
  };

  const infoStyle = {
    fontSize: "1.2rem",
    color: "#555",
    marginBottom: "20px",
  };

  const buttonStyle = {
    background: "#dc3545",
    color: "white",
    padding: "12px 25px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: "bold",
    transition: "background-color 0.3s ease",
    marginTop: "30px",
  };

  const buttonHoverStyle = {
    backgroundColor: "#c82333",
  };

  return (
    <div style={containerStyle}>
      <div style={contentBoxStyle}>
        <h1 style={titleStyle}>👋 Bienvenido, {usuario.usuario || "Jefe"}</h1>
        <p style={infoStyle}>
          Tu rol es: <strong>{usuario.rol || "JEFE"}</strong>
        </p>

        <p style={{ color: "#666", fontSize: "1rem" }}>
          Aquí puedes supervisar a tus empleados y generar reportes.
        </p>

        <button
          onClick={handleLogout}
          style={buttonStyle}
          onMouseOver={(e) => Object.assign(e.target.style, buttonHoverStyle)}
          onMouseOut={(e) => Object.assign(e.target.style, buttonStyle)}
        >
          Cerrar Sesión
        </button>
      </div>
    </div>
  );
}
import { useNavigate, Link } from "react-router-dom";

const navBtnStyle = {
  background: "none",
  border: "none",
  textAlign: "left",
  fontSize: "16px",
  color: "#333",
  cursor: "pointer",
  padding: "8px 5px",
  borderRadius: "6px",
  textDecoration: "none",
};

const panelStyle = {
  background: "#fff",
  borderRadius: "12px",
  padding: "20px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
};

export default function Recursos() {
  const navigate = useNavigate();
  const usuario = JSON.parse(localStorage.getItem("usuario")) || { usuario: "Empleado" };

  const handleLogout = () => {
    localStorage.removeItem("usuario");
    navigate("/");
  };

  return (
    <div style={{ display: "flex", height: "100vh", width: "100vw", background: "#f9fafb" }}>
      {/* SIDEBAR */}
      <aside
        style={{
          width: "250px",
          background: "#ffffff",
          borderRight: "1px solid #ddd",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div>
          <h2 style={{ fontSize: "20px", fontWeight: "bold", textAlign: "center", marginBottom: "20px" }}>
            🌊 SoulSpace
          </h2>
          <nav style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            <Link to="/inicio-empleado" style={navBtnStyle}>📊 Inicio</Link>
            <Link to="/chat-ia" style={navBtnStyle}>💬 Chat con IA</Link>
            <Link to="/preguntas-diarias" style={navBtnStyle}>📝 Preguntas diarias</Link>
            <Link to="/perfil" style={navBtnStyle}>👤 Perfil</Link>
            <Link to="/mi-progreso" style={navBtnStyle}>📈 Mi progreso</Link>
            <Link to="/recursos" style={navBtnStyle}>📚 Recursos</Link>
            <Link to="/tareas" style={navBtnStyle}>✅ Tareas</Link>
            <Link to="/configuracion" style={navBtnStyle}>⚙️ Configuración</Link>
          </nav>
        </div>
        <button
          onClick={handleLogout}
          style={{
            background: "none",
            border: "none",
            color: "#e53935",
            fontWeight: "bold",
            textAlign: "left",
            marginTop: "20px",
            cursor: "pointer",
            padding: "8px 5px",
          }}
        >
          → Salir
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column", padding: "30px", overflowY: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <h1 style={{ fontSize: "26px", fontWeight: "bold" }}>📚 Recursos</h1>
        </div>

        {/* Contenido de Recursos */}
        <div style={{ ...panelStyle, marginTop: "10px" }}>
          <h3>Guías y materiales</h3>
          <ul style={{ marginTop: "10px", lineHeight: "1.8" }}>
            <li>📄 Manual de uso de SoulSpace</li>
            <li>📚 Recursos para manejo del estrés</li>
            <li>🎧 Playlist de música relajante</li>
            <li>🧘‍♂️ Videos de meditación guiada</li>
          </ul>
        </div>

        <div style={{ ...panelStyle, marginTop: "20px" }}>
          <h3>Artículos recomendados</h3>
          <p>🔗 <a href="https://www.psychologytoday.com" target="_blank" rel="noreferrer">Psychology Today</a></p>
          <p>🔗 <a href="https://www.healthline.com" target="_blank" rel="noreferrer">Healthline - Bienestar</a></p>
        </div>
      </main>
    </div>
  );
}

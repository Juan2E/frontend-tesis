import { useState } from "react";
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

export default function Progreso() {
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
            <Link to="/mi-progreso" style={navBtnStyle}>📊 Dashboard</Link>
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
          <h1 style={{ fontSize: "26px", fontWeight: "bold" }}>📈 Mi progreso</h1>
          <select style={{ border: "1px solid #ccc", borderRadius: "6px", padding: "5px 10px" }}>
            <option>Esta semana</option>
            <option>Este mes</option>
            <option>Último trimestre</option>
          </select>
          <button
            style={{
              background: "#10b981",
              color: "#fff",
              border: "none",
              padding: "10px 16px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Descargar reporte
          </button>
        </div>

        {/* Tarjetas de resumen */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "20px" }}>
          <Card title="Días evaluados" value="12" />
          <Card title="Estado promedio" value="Bueno" />
          <Card title="Actividades" value="45" />
          <Card title="Mejora" value="+15%" />
        </div>

        {/* Sección de gráficas */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px", marginTop: "20px" }}>
          <div style={panelStyle}>📊 <strong>Actividad semanal</strong><p>Gráfico de barras aquí</p></div>
          <div style={panelStyle}>🟢 <strong>85% bienestar</strong><p>Gráfico circular aquí</p></div>
          <div style={panelStyle}>✅ <strong>28 días evaluados</strong><p>Estado excelente</p></div>
        </div>

        {/* Tendencias */}
        <div style={{ ...panelStyle, marginTop: "20px" }}>
          <h3 style={{ marginBottom: "10px" }}>Tendencia de bienestar</h3>
          <p>📈 Esta semana: <span style={{ color: "green" }}>+12%</span></p>
          <p>📈 Este mes: <span style={{ color: "green" }}>+89%</span></p>
          <p>📉 Trimestre: <span style={{ color: "red" }}>-3%</span></p>
        </div>

        {/* Logros */}
        <div style={{ ...panelStyle, marginTop: "20px" }}>
          <h3>Logros y metas</h3>
          <p>🏆 Evaluaciones diarias: 3 de 4</p>
          <p>🏆 Actividades semanal: 4 de 4</p>
          <p>🏆 Conversaciones con IA: 2 de 4</p>
        </div>

        {/* Recomendaciones */}
        <div style={{ ...panelStyle, marginTop: "20px" }}>
          <h3>Recomendaciones</h3>
          <p>🔸 <strong>Área de mejora:</strong> Intenta meditar más.</p>
          <p>🔹 <strong>Sugerencia:</strong> Prueba nuevas actividades de relajación.</p>
          <p>✅ <strong>¡Excelente progreso!</strong> Continúa con tu rutina de ejercicios.</p>
        </div>
      </main>
    </div>
  );
}

// --- COMPONENTE AUXILIAR ---
function Card({ title, value }) {
  return (
    <div style={panelStyle}>
      <h4 style={{ fontSize: "14px", color: "#666" }}>{title}</h4>
      <p style={{ fontSize: "22px", fontWeight: "bold" }}>{value}</p>
    </div>
  );
}

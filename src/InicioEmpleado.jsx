import { useState } from "react";
import { useNavigate, Link } from "react-router-dom"; // 👈 CORRECCIÓN 1: Importar Link
// --- ESTILOS REUTILIZABLES --- (Los moví aquí para que estén disponibles)
const navBtnStyle = {
  background: "none",
  border: "none",
  textAlign: "left",
  fontSize: "16px",
  color: "#333",
  cursor: "pointer",
  padding: "8px 5px",
  borderRadius: "6px",
  textDecoration: "none", // 👈 Añadido para quitar el subrayado por defecto del enlace
};

const panelStyle = {
  background: "#fff",
  borderRadius: "12px",
  padding: "20px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
  height: "100%",
  display: "flex",
  flexDirection: "column",
};

const panelTitleStyle = {
  fontSize: "18px",
  marginBottom: "15px",
  borderBottom: "1px solid #eee",
  paddingBottom: "5px",
};

export default function InicioEmpleado() {
  const navigate = useNavigate();

  // No necesitas useState si el valor es fijo y solo se usa para display.
  // const [usuario, setUsuario] = useState(JSON.parse(localStorage.getItem("usuario")) || { usuario: "Empleado" });
  const usuario = JSON.parse(localStorage.getItem("usuario")) || { usuario: "Empleado" };

  const handleLogout = () => {
    // 1️⃣ Borrar datos del usuario
    localStorage.removeItem("usuario");

    // 2️⃣ Redirigir al login
    navigate("/");
  };

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        width: "100vw",
        background: "#f9fafb",
      }}
    >
      {/* Sidebar */}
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
          <h2
            style={{
              fontSize: "20px",
              fontWeight: "bold",
              textAlign: "center",
              marginBottom: "20px",
            }}
          >
            🌊 SoulSpace
          </h2>
          <nav style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            {/* El componente <Link> se comporta como un <a> pero evita la recarga completa de la página */}
            <Link to="/dashboard" style={navBtnStyle}>📊 Dashboard</Link>
            {/* 👈 CORRECCIÓN 3: La ruta debe ser la configurada en tu Router, no el nombre del archivo. */}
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
            padding: "8px 5px", // Estilo extra para alinear con los links
          }}
        >
          → Salir
        </button>
      </aside>

      {/* Main Content */}
      <main
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          padding: "30px",
          overflowY: "auto",
        }}
      >
        <h1 style={{ fontSize: "28px", marginBottom: "10px" }}>
          ¡Bienvenido, {usuario.usuario}!
        </h1>
        <p style={{ color: "#555", marginBottom: "30px" }}>
          Resumen de tus actividades
        </p>

        {/* Tarjetas de resumen */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
            marginBottom: "30px",
          }}
        >
          <Card title="Tareas Pendientes" value="12" color="#f59e0b" />
          <Card title="Tareas Completadas" value="7" color="#10b981" />
          <Card title="Progreso Total" value="69%" color="#3b82f6" />
        </div>

        {/* Sección de tareas y actividades */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: "20px",
            flex: 1,
          }}
        >
          <div style={panelStyle}>
            <h3 style={panelTitleStyle}>Tareas Activas</h3>
            <Task text="Revisar el proyecto" color="#f59e0b" />
            <Task text="Revisar el proyecto" color="#3b82f6" />
            <Task text="Revisar el proyecto" color="#10b981" />
          </div>

          <div style={panelStyle}>
            <h3 style={panelTitleStyle}>Actividades Hechas</h3>
            <Activity text="Tareas Completadas" time="Hace 5 minutos" color="#10b981" />
            <Activity text="Proyecto Completado" time="Hace 7 horas" color="#3b82f6" />
            <Activity text="Crud Completado" time="Hace 11 horas" color="#f59e0b" />
          </div>
        </div>
      </main>
    </div>
  );
}

// --- COMPONENTES AUXILIARES ---
// (Los componentes auxiliares Card, Task y Activity se mantienen igual)
function Card({ title, value, color }) { /* ... */ }
function Task({ text, color }) { /* ... */ }
function Activity({ text, time, color }) { /* ... */ }

// ... (Los componentes auxiliares Card, Task y Activity deben estar definidos aquí, 
//      pero por simplicidad los he omitido en esta respuesta, asumiendo que están en tu archivo)
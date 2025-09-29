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
  marginBottom: "20px",
};

const statCardStyle = {
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  color: "white",
  borderRadius: "12px",
  padding: "20px",
  textAlign: "center",
  flex: 1,
  margin: "0 10px",
};

export default function Tareas() {
  const navigate = useNavigate();
  const usuario = JSON.parse(localStorage.getItem("usuario")) || { usuario: "Empleado" };

  const handleLogout = () => {
    localStorage.removeItem("usuario");
    navigate("/");
  };

  // Datos de ejemplo para tareas
  const tareasPendientes = [
    { id: 1, titulo: "Hacer 10 minutos de meditación", tiempo: "10 min", completada: false },
    { id: 2, titulo: "Completar informe mensual", tiempo: "30 min", completada: false },
    { id: 3, titulo: "Revisar métricas de desempeño", tiempo: "15 min", completada: false },
    { id: 4, titulo: "Planificar actividades de bienestar", tiempo: "20 min", completada: false },
    { id: 5, titulo: "Ejercicios de respiración", tiempo: "5 min", completada: false },
  ];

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
            <Link to="/tareas" style={{...navBtnStyle, background: "#e3f2fd", fontWeight: "bold"}}>✅ Tareas</Link>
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
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
          <h1 style={{ fontSize: "26px", fontWeight: "bold", color: "#333" }}>
            Visualiza tu evolución de bienestar emocional
          </h1>
          <span style={{ color: "#666" }}>Bienvenido/a, {usuario.usuario}</span>
        </div>

        {/* Statistics Cards */}
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "30px" }}>
          <div style={statCardStyle}>
            <div style={{ fontSize: "32px", fontWeight: "bold", marginBottom: "5px" }}>12</div>
            <div style={{ fontSize: "14px", opacity: 0.9 }}>Tareas Pendientes</div>
          </div>
          <div style={{...statCardStyle, background: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)"}}>
            <div style={{ fontSize: "32px", fontWeight: "bold", marginBottom: "5px" }}>8</div>
            <div style={{ fontSize: "14px", opacity: 0.9 }}>Tareas Completadas</div>
          </div>
          <div style={{...statCardStyle, background: "linear-gradient(135deg, #fc466b 0%, #3f5efb 100%)"}}>
            <div style={{ fontSize: "32px", fontWeight: "bold", marginBottom: "5px" }}>40%</div>
            <div style={{ fontSize: "14px", opacity: 0.9 }}>Progreso Total</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: "30px" }}>
          {/* Left Column - Filter and Tasks */}
          <div style={{ flex: 2 }}>
            {/* Filter Section */}
            <div style={panelStyle}>
              <h3 style={{ marginBottom: "15px", fontSize: "18px", fontWeight: "600" }}>Filtrar Tarea</h3>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <button style={{
                  padding: "8px 16px",
                  background: "#667eea",
                  color: "white",
                  border: "none",
                  borderRadius: "20px",
                  fontSize: "14px",
                  cursor: "pointer"
                }}>
                  Todas
                </button>
                <button style={{
                  padding: "8px 16px",
                  background: "transparent",
                  color: "#667",
                  border: "1px solid #ddd",
                  borderRadius: "20px",
                  fontSize: "14px",
                  cursor: "pointer"
                }}>
                  Pendientes
                </button>
                <button style={{
                  padding: "8px 16px",
                  background: "transparent",
                  color: "#667",
                  border: "1px solid #ddd",
                  borderRadius: "20px",
                  fontSize: "14px",
                  cursor: "pointer"
                }}>
                  Completadas
                </button>
              </div>
            </div>

            {/* Tasks List */}
            <div style={panelStyle}>
              <h3 style={{ marginBottom: "20px", fontSize: "18px", fontWeight: "600" }}>Tareas Pendientes</h3>
              {tareasPendientes.map(tarea => (
                <div key={tarea.id} style={{
                  display: "flex",
                  alignItems: "flex-start",
                  padding: "15px",
                  border: "1px solid #f0f0f0",
                  borderRadius: "8px",
                  marginBottom: "10px",
                  background: tarea.completada ? "#f8f9fa" : "#fff"
                }}>
                  <input 
                    type="checkbox" 
                    style={{ 
                      marginRight: "15px", 
                      marginTop: "2px",
                      width: "18px",
                      height: "18px"
                    }} 
                    checked={tarea.completada}
                    onChange={() => {}}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ 
                      fontWeight: "500", 
                      marginBottom: "5px",
                      textDecoration: tarea.completada ? "line-through" : "none",
                      color: tarea.completada ? "#666" : "#333"
                    }}>
                      {tarea.titulo}
                    </div>
                    <div style={{ 
                      display: "flex", 
                      alignItems: "center", 
                      gap: "10px",
                      fontSize: "14px",
                      color: "#666"
                    }}>
                      <span style={{
                        padding: "2px 8px",
                        background: tarea.completada ? "#d4edda" : "#fff3cd",
                        color: tarea.completada ? "#155724" : "#856404",
                        borderRadius: "12px",
                        fontSize: "12px",
                        border: "1px solid transparent"
                      }}>
                        {tarea.completada ? "completado" : "pendiente"}
                      </span>
                      <span>Tiempo estimado: {tarea.tiempo}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Progress and Actions */}
          <div style={{ flex: 1 }}>
            <div style={panelStyle}>
              <h3 style={{ marginBottom: "15px", fontSize: "18px", fontWeight: "600" }}>Progreso Semanal</h3>
              <div style={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                borderRadius: "10px",
                padding: "20px",
                color: "white",
                textAlign: "center"
              }}>
                <div style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "10px" }}>65%</div>
                <div style={{ fontSize: "14px", opacity: 0.9 }}>Completado esta semana</div>
              </div>
            </div>

            <div style={panelStyle}>
              <h3 style={{ marginBottom: "15px", fontSize: "18px", fontWeight: "600" }}>Acciones Rápidas</h3>
              <button style={{
                width: "100%",
                padding: "12px",
                background: "#667eea",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                marginBottom: "10px",
                fontSize: "14px",
                fontWeight: "500"
              }}>
                + Agregar Nueva Tarea
              </button>
              <button style={{
                width: "100%",
                padding: "12px",
                background: "transparent",
                color: "#667eea",
                border: "1px solid #667eea",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: "500"
              }}>
                📅 Ver Calendario
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
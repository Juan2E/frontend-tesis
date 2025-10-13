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

export default function Preguntas() {
  const navigate = useNavigate();
  const [estres, setEstres] = useState(3);
  const [actividades, setActividades] = useState([]);

  const toggleActividad = (actividad) => {
    setActividades((prev) =>
      prev.includes(actividad)
        ? prev.filter((a) => a !== actividad)
        : [...prev, actividad]
    );
  };

  const handleLogout = () => {
    localStorage.removeItem("usuario");
    navigate("/");
  };

  const handleEnviar = () => {
    console.log("📩 Respuestas enviadas:");
    console.log({ estres, actividades });
    alert("✅ Respuestas enviadas con éxito");
  };

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        width: "100vw",
        background: "#f9fafb",
        margin: 0,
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
          height: "100%",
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

          {/* NAV */}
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

      {/* Main content */}
      <main
        style={{
          flex: 1,
          padding: "30px",
          overflowY: "auto",
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <h1 style={{ fontSize: "24px", marginBottom: "20px" }}>
          📝 Preguntas Diarias
        </h1>

        {/* Pregunta 1 */}
        <div style={cardStyle}>
          <p>¿Cómo te sientes en general hoy?</p>
          <div style={emojiRow}>
            {["😢 Muy Triste", "😟 Mal", "😐 Normal", "😊 Feliz", "😕 Meh"].map(
              (item) => (
                <button key={item} style={emojiBtn}>
                  {item.split(" ")[0]} <br />
                  <span style={{ fontSize: "12px" }}>{item.split(" ")[1]}</span>
                </button>
              )
            )}
          </div>
        </div>

        {/* Pregunta 2 */}
        <div style={cardStyle}>
          <p>¿Cuál es tu nivel de estrés actual?</p>
          <input
            type="range"
            min="0"
            max="10"
            value={estres}
            onChange={(e) => setEstres(e.target.value)}
            style={{ width: "100%" }}
          />
          <p style={{ textAlign: "center", marginTop: "10px" }}>{estres}/10</p>
        </div>

        {/* Pregunta 3 */}
        <div style={cardStyle}>
          <p>¿Cómo calificas tu calidad de sueño anoche?</p>
          <div style={emojiRow}>
            {["😴 Muy Triste", "😟 Mal", "😐 Normal", "😊 Bien", "😁 Excelente"].map(
              (item) => (
                <button key={item} style={emojiBtn}>
                  {item.split(" ")[0]} <br />
                  <span style={{ fontSize: "12px" }}>{item.split(" ")[1]}</span>
                </button>
              )
            )}
          </div>
        </div>

        {/* Pregunta 4 */}
        <div style={cardStyle}>
          <p>¿Cómo te sientes emocionalmente hoy?</p>
          {[
            "Emocionado/a y motivado/a",
            "Positivo/a y enfocado/a",
            "Neutral, es un día normal",
            "Abrumado/a pero manejable",
            "Muy estresado/a y desmotivado/a",
          ].map((text) => (
            <label key={text} style={labelStyle}>
              <input type="radio" name="emocion" value={text} /> {text}
            </label>
          ))}
        </div>

        {/* Pregunta 5 */}
        <div style={cardStyle}>
          <p>
            ¿Qué actividades de bienestar has realizado hoy?{" "}
            <small>(Selecciona todas las que apliquen)</small>
          </p>
          <div style={checkboxGrid}>
            {[
              "Ejercicio físico",
              "Meditación",
              "Tiempo social",
              "Hobbies",
              "Tiempo en naturaleza",
              "Ninguna actividad",
            ].map((actividad) => (
              <label key={actividad} style={checkboxStyle}>
                <input
                  type="checkbox"
                  checked={actividades.includes(actividad)}
                  onChange={() => toggleActividad(actividad)}
                />{" "}
                {actividad}
              </label>
            ))}
          </div>
        </div>

        {/* ✅ BOTÓN ENVIAR */}
        <button
          onClick={handleEnviar}
          style={{
            marginTop: "20px",
            background: "#3b82f6",
            color: "white",
            border: "none",
            borderRadius: "8px",
            padding: "12px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
            alignSelf: "center",
            width: "200px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          📤 Enviar
        </button>
      </main>
    </div>
  );
}

// --- ESTILOS ---
const cardStyle = {
  background: "#fff",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
  marginBottom: "20px",
};

const emojiRow = {
  display: "flex",
  justifyContent: "space-around",
  marginTop: "10px",
};

const emojiBtn = {
  background: "none",
  border: "1px solid #ddd",
  borderRadius: "12px",
  padding: "10px",
  fontSize: "20px",
  cursor: "pointer",
  minWidth: "60px",
};

const labelStyle = {
  display: "block",
  marginBottom: "8px",
};

const checkboxGrid = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "10px",
};

const checkboxStyle = {
  display: "flex",
  alignItems: "center",
};

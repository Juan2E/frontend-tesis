import { useState } from "react";
import { useNavigate, Link } from "react-router-dom"; // Importamos Link

// --- ESTILOS REUTILIZABLES (DEBEN ESTAR DISPONIBLES EN AMBOS ARCHIVOS) ---
const navBtnStyle = {
  background: "none",
  border: "none",
  textAlign: "left",
  fontSize: "16px",
  color: "#333",
  cursor: "pointer",
  padding: "8px 5px",
  borderRadius: "6px",
  textDecoration: "none", // Para quitar el subrayado del Link
};

export default function IA() {
  const navigate = useNavigate();

  // Estado para el manejo del chat
  const [messages, setMessages] = useState([
    { sender: 'IA', text: '¡Hola! Soy tu asistente de SoulSpace. ¿En qué puedo ayudarte hoy?' }
  ]);
  const [input, setInput] = useState('');

  const usuario = JSON.parse(localStorage.getItem("usuario")) || { usuario: "Empleado" };

  const handleLogout = () => {
    localStorage.removeItem("usuario");
    navigate("/");
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (input.trim() === '') return;

    // 1. Añadir el mensaje del usuario
    const userMessage = { sender: 'user', text: input.trim() };
    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setInput('');

    // 2. Simular respuesta de la IA (puedes reemplazar esto con tu llamada API)
    setTimeout(() => {
      const iaResponse = { sender: 'IA', text: 'Gracias por tu mensaje. Estoy procesando tu solicitud...' };
      setMessages((prevMessages) => [...prevMessages, iaResponse]);
    }, 1000);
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
      {/* Sidebar - Mantenemos la misma estructura */}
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
          {/* Navegación con Link */}
          <nav style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            {/* Asegúrate de que este 'to' coincida con la ruta de tu Dashboard */}
            <Link to="/mi-progreso" style={navBtnStyle}>📊 Dashboard</Link> 
            <Link to="/chat-ia" style={{...navBtnStyle, background: '#e0f2f1', color: '#00796b'}}>💬 Chat con IA</Link>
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
          }}
        >
          → Salir
        </button>
      </aside>

      {/* Main Content - Área de Chat */}
      <main
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          padding: "30px",
        }}
      >
        <h1 style={{ fontSize: "28px", marginBottom: "10px" }}>
          💬 Chat con Asistente IA
        </h1>
        <p style={{ color: "#555", marginBottom: "30px" }}>
          Pregunta sobre tus tareas, proyectos o recursos de apoyo.
        </p>

        {/* Contenedor del Chat */}
        <div
          style={{
            flex: 1,
            background: "#ffffff",
            borderRadius: "12px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          {/* Mensajes */}
          <div
            style={{
              flex: 1,
              padding: "20px",
              overflowY: "auto",
            }}
          >
            {messages.map((msg, index) => (
              <Message key={index} sender={msg.sender} text={msg.text} />
            ))}
          </div>

          {/* Formulario de Input */}
          <form
            onSubmit={handleSend}
            style={{
              padding: "15px",
              borderTop: "1px solid #eee",
              display: "flex",
              gap: "10px",
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe tu mensaje..."
              style={{
                flex: 1,
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                fontSize: "16px",
              }}
            />
            <button
              type="submit"
              style={{
                background: "#3b82f6",
                color: "white",
                border: "none",
                padding: "10px 20px",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Enviar
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

// --- COMPONENTE DE MENSAJE DE CHAT ---
function Message({ sender, text }) {
  const isIA = sender === 'IA';
  return (
    <div
      style={{
        display: "flex",
        justifyContent: isIA ? "flex-start" : "flex-end",
        marginBottom: "15px",
      }}
    >
      <div
        style={{
          maxWidth: "70%",
          padding: "10px 15px",
          borderRadius: "15px",
          background: isIA ? "#e0f7fa" : "#3b82f6",
          color: isIA ? "#333" : "white",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        }}
      >
        {isIA && <strong style={{ display: 'block', marginBottom: '5px', fontSize: '12px', color: '#00796b' }}>IA</strong>}
        {text}
      </div>
    </div>
  );
}
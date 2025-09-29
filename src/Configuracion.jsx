import { useNavigate, Link } from "react-router-dom";
import { useState, useEffect } from "react";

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
  padding: "25px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
  marginBottom: "20px",
};

// Componente reutilizable para switches
const ToggleSwitch = ({ checked, onChange }) => (
  <label style={{ position: "relative", display: "inline-block", width: "50px", height: "24px" }}>
    <input
      type="checkbox"
      style={{ opacity: 0, width: 0, height: 0 }}
      checked={checked}
      onChange={onChange}
    />
    <span style={{
      position: "absolute",
      cursor: "pointer",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: checked ? "#4CAF50" : "#ccc",
      transition: ".4s",
      borderRadius: "24px"
    }}>
      <span style={{
        position: "absolute",
        height: "18px",
        width: "18px",
        left: checked ? "29px" : "3px",
        bottom: "3px",
        backgroundColor: "white",
        transition: ".4s",
        borderRadius: "50%"
      }}></span>
    </span>
  </label>
);

// Componente reutilizable para botones de selección
const SelectionButton = ({ label, isSelected, onClick }) => (
  <button
    onClick={onClick}
    style={{
      padding: "8px 16px",
      background: isSelected ? "#333" : "transparent",
      color: isSelected ? "white" : "#333",
      border: isSelected ? "none" : "1px solid #ddd",
      borderRadius: "6px",
      cursor: "pointer",
      fontWeight: isSelected ? "500" : "normal"
    }}
  >
    {label}
  </button>
);

// Componente para el mensaje de guardado
const SaveMessage = ({ show, message }) => {
  if (!show) return null;

  return (
    <div style={{
      position: "fixed",
      top: "20px",
      right: "20px",
      background: "#4CAF50",
      color: "white",
      padding: "15px 20px",
      borderRadius: "8px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
      zIndex: 1000,
      display: "flex",
      alignItems: "center",
      gap: "10px",
      animation: "slideIn 0.3s ease-out"
    }}>
      <span style={{ fontSize: "18px" }}>✓</span>
      <span>{message}</span>
    </div>
  );
};

export default function Configuracion() {
  const navigate = useNavigate();
  const usuario = JSON.parse(localStorage.getItem("usuario")) || { usuario: "Empleado" };

  // Estado para el mensaje de guardado
  const [saveMessage, setSaveMessage] = useState({ show: false, message: "" });
  const [selectedTheme, setSelectedTheme] = useState(0);
  const [selectedFontSize, setSelectedFontSize] = useState(1);
  const [notificationsState, setNotificationsState] = useState([
    { enabled: true },
    { enabled: true },
    { enabled: false },
    { enabled: false }
  ]);
  const [privacyState, setPrivacyState] = useState([
    { enabled: false },
    { enabled: true },
    { enabled: false }
  ]);

  const handleLogout = () => {
    localStorage.removeItem("usuario");
    navigate("/");
  };

  // Efecto para ocultar automáticamente el mensaje después de 3 segundos
  useEffect(() => {
    if (saveMessage.show) {
      const timer = setTimeout(() => {
        setSaveMessage({ show: false, message: "" });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [saveMessage.show]);

  // Función para guardar cambios
  const handleSaveChanges = () => {
    // Simular guardado de configuración
    const configuracion = {
      tema: selectedTheme,
      tamañoFuente: selectedFontSize,
      notificaciones: notificationsState,
      privacidad: privacyState
    };
    
    // Guardar en localStorage (simulación)
    localStorage.setItem("configuracion", JSON.stringify(configuracion));
    
    // Mostrar mensaje de éxito
    setSaveMessage({ 
      show: true, 
      message: "¡Configuración guardada exitosamente!" 
    });
  };

  // ✅ Datos del perfil de usuario iterativos
  const profileData = {
    version: "5.0.1",
    modification: "Aportación de modificaciones",
    userInfo: [
      { label: "Idioma", value: "Español" },
      { label: "Zona horaria", value: "UTC-5 (Colombia/Perú)" },
      { label: "Correo", value: usuario?.correo || "correo@ejemplo.com" },
      { label: "Rol", value: usuario?.rol || "EMPLEADO" },
    ]
  };

  // ✅ Datos de notificaciones completamente iterativos
  const notificationsData = {
    title: "Notificaciones",
    description: "Controlo crítico y cuando recibirá recordatorias",
    sections: [
      {
        type: "toggle",
        items: [
          { 
            title: "Recordatorios de meditación", 
            description: "Ruedas recordatorias para uso exteriores de meditación" 
          },
          { 
            title: "Recordatorios de tareas", 
            description: "Notificaciones sobre tareas periódicas" 
          },
          { 
            title: "Preguntas Diarias", 
            description: "Recordatorios para recordar preguntas de refrescos" 
          },
          { 
            title: "Resumen semanal", 
            description: "Recertamiento para requeridas preguntas de refrescos" 
          }
        ]
      },
      {
        type: "schedule",
        title: "Horarios de notificación",
        description: "Nivel de foto:",
        time: "08:00 a.m."
      }
    ]
  };

  // ✅ Datos de privacidad y datos completamente iterativos
  const privacyData = {
    title: "Privacidad y Datos",
    description: "Control el centro de categorías donde generarlas",
    items: [
      { 
        title: "Compartir datos anormos", 
        description: "Ayuda a seguir en cualquier computación debe anormarse" 
      },
      { 
        title: "Backup automática", 
        description: "Ayuda a seguir trabajando congestivamente antes, mientras" 
      },
      { 
        title: "Modo offline", 
        description: "Personalizar la tienda sin centros a internet" 
      }
    ]
  };

  // ✅ Datos de apariencia completamente iterativos
  const appearanceData = {
    title: "Aparencia",
    description: "Proporción si intenta seguir tus preferencias",
    sections: [
      {
        title: "Tema:",
        type: "selection",
        options: ["Claro", "Oscuro", "Sistema"]
      },
      {
        title: "Tamaño de fuente",
        type: "selection",
        options: ["Pequeño", "Normal", "Grande"]
      }
    ]
  };

  // ✅ Datos de objetivos de bienestar iterativos
  const wellnessGoalsData = {
    title: "Objetivos de Bienestar",
    description: "Define las metas dentro y transactar:",
    goals: [
      { activity: "Meditación clásica", target: "10 minutos por día" },
      { activity: "Adicionales", target: "3 horas" },
      { activity: "Ejercicio físico", target: "3 veces por semana" },
      { activity: "Descanso", target: "8 horas diarias" }
    ]
  };

  // Handlers para cambios de estado
  const handleNotificationToggle = (index) => {
    const updatedNotifications = [...notificationsState];
    updatedNotifications[index].enabled = !updatedNotifications[index].enabled;
    setNotificationsState(updatedNotifications);
  };

  const handlePrivacyToggle = (index) => {
    const updatedPrivacy = [...privacyState];
    updatedPrivacy[index].enabled = !updatedPrivacy[index].enabled;
    setPrivacyState(updatedPrivacy);
  };

  // Función para cancelar cambios
  const handleCancel = () => {
    // Restablecer a valores por defecto
    setSelectedTheme(0);
    setSelectedFontSize(1);
    setNotificationsState([
      { enabled: true },
      { enabled: true },
      { enabled: false },
      { enabled: false }
    ]);
    setPrivacyState([
      { enabled: false },
      { enabled: true },
      { enabled: false }
    ]);
    
    // Mostrar mensaje de cancelación
    setSaveMessage({ 
      show: true, 
      message: "Cambios cancelados" 
    });
  };

  return (
    <div style={{ display: "flex", height: "100vh", width: "100vw", background: "#f9fafb" }}>
      {/* Mensaje de guardado */}
      <SaveMessage show={saveMessage.show} message={saveMessage.message} />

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
            <Link to="/configuracion" style={{ ...navBtnStyle, background: "#e3f2fd", fontWeight: "bold" }}>⚙️ Configuración</Link>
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
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <h1 style={{ fontSize: "26px", fontWeight: "bold" }}>⚙️ Configuración</h1>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ color: "#666", fontSize: "14px" }}>Versión {profileData.version}</span>
            <span style={{ color: "#666", fontSize: "14px", background: "#e3f2fd", padding: "4px 8px", borderRadius: "4px" }}>
              {profileData.modification}
            </span>
          </div>
        </div>

        {/* Perfil de Usuario ITERATIVO */}
        <div style={panelStyle}>
          <h2 style={{ marginBottom: "20px", fontSize: "20px", fontWeight: "600" }}>Perfil de Usuario</h2>
          <p style={{ marginBottom: "15px", color: "#666" }}>Aportación de productos y preferencias básicas</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            {profileData.userInfo.map((item, index) => (
              <div key={index} style={{
                padding: "10px 0",
                borderBottom: index < profileData.userInfo.length - 1 ? "1px solid #eee" : "none"
              }}>
                <div style={{ fontWeight: "500", color: "#333" }}>{item.label}</div>
                <div style={{ color: "#666" }}>{item.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
          {/* Columna Izquierda */}
          <div>
            {/* ✅ Notificaciones COMPLETAMENTE ITERATIVAS */}
            <div style={panelStyle}>
              <h2 style={{ marginBottom: "20px", fontSize: "20px", fontWeight: "600" }}>{notificationsData.title}</h2>
              <p style={{ marginBottom: "15px", color: "#666" }}>{notificationsData.description}</p>
              
              {notificationsData.sections.map((section, sectionIndex) => (
                <div key={sectionIndex}>
                  {section.type === "toggle" && (
                    <div style={{ marginBottom: "20px" }}>
                      {section.items.map((item, itemIndex) => (
                        <div key={itemIndex} style={{ 
                          display: "flex", 
                          justifyContent: "space-between", 
                          alignItems: "center", 
                          marginBottom: "15px" 
                        }}>
                          <div>
                            <div style={{ fontWeight: "500" }}>{item.title}</div>
                            <div style={{ fontSize: "14px", color: "#666" }}>{item.description}</div>
                          </div>
                          <ToggleSwitch 
                            checked={notificationsState[itemIndex]?.enabled || false}
                            onChange={() => handleNotificationToggle(itemIndex)}
                          />
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {section.type === "schedule" && (
                    <div>
                      <h3 style={{ marginBottom: "10px", fontSize: "16px", fontWeight: "600" }}>
                        {section.title}
                      </h3>
                      <p style={{ marginBottom: "10px", fontSize: "14px", color: "#666" }}>
                        {section.description}
                      </p>
                      <div style={{ 
                        display: "inline-block", 
                        padding: "8px 15px", 
                        border: "1px solid #ddd", 
                        borderRadius: "6px", 
                        background: "#f9f9f9" 
                      }}>
                        {section.time}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* ✅ Privacidad y Datos COMPLETAMENTE ITERATIVOS */}
            <div style={panelStyle}>
              <h2 style={{ marginBottom: "20px", fontSize: "20px", fontWeight: "600" }}>{privacyData.title}</h2>
              <p style={{ marginBottom: "15px", color: "#666" }}>{privacyData.description}</p>
              
              <div>
                {privacyData.items.map((item, index) => (
                  <div key={index} style={{ 
                    display: "flex", 
                    justifyContent: "space-between", 
                    alignItems: "center", 
                    marginBottom: "15px" 
                  }}>
                    <div>
                      <div style={{ fontWeight: "500" }}>{item.title}</div>
                      <div style={{ fontSize: "14px", color: "#666" }}>{item.description}</div>
                    </div>
                    <ToggleSwitch 
                      checked={privacyState[index]?.enabled || false}
                      onChange={() => handlePrivacyToggle(index)}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Columna Derecha */}
          <div>
            {/* ✅ Apariencia COMPLETAMENTE ITERATIVA */}
            <div style={panelStyle}>
              <h2 style={{ marginBottom: "20px", fontSize: "20px", fontWeight: "600" }}>{appearanceData.title}</h2>
              <p style={{ marginBottom: "15px", color: "#666" }}>{appearanceData.description}</p>
              
              {appearanceData.sections.map((section, sectionIndex) => (
                <div key={sectionIndex} style={{ marginBottom: sectionIndex === 0 ? "20px" : "0" }}>
                  <h3 style={{ marginBottom: "10px", fontSize: "16px", fontWeight: "600" }}>
                    {section.title}
                  </h3>
                  <div style={{ display: "flex", gap: "10px" }}>
                    {section.options.map((option, optionIndex) => (
                      <SelectionButton 
                        key={optionIndex}
                        label={option} 
                        isSelected={
                          sectionIndex === 0 
                            ? optionIndex === selectedTheme 
                            : optionIndex === selectedFontSize
                        }
                        onClick={() => {
                          if (sectionIndex === 0) {
                            setSelectedTheme(optionIndex);
                          } else {
                            setSelectedFontSize(optionIndex);
                          }
                        }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* ✅ Objetivos de Bienestar ITERATIVOS */}
            <div style={panelStyle}>
              <h2 style={{ marginBottom: "20px", fontSize: "20px", fontWeight: "600" }}>{wellnessGoalsData.title}</h2>
              <p style={{ marginBottom: "15px", color: "#666" }}>{wellnessGoalsData.description}</p>
              
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid #eee" }}>
                    <th style={{ padding: "10px", textAlign: "left", fontWeight: "500", color: "#333" }}>Actividad</th>
                    <th style={{ padding: "10px", textAlign: "left", fontWeight: "500", color: "#333" }}>Meta</th>
                  </tr>
                </thead>
                <tbody>
                  {wellnessGoalsData.goals.map((goal, index) => (
                    <tr key={index} style={{ borderBottom: index < wellnessGoalsData.goals.length - 1 ? "1px solid #eee" : "none" }}>
                      <td style={{ 
                        padding: "10px", 
                        fontWeight: goal.activity.includes("Adicionales") ? "500" : "normal", 
                        color: goal.activity.includes("Adicionales") ? "#333" : "#666" 
                      }}>
                        {goal.activity}
                      </td>
                      <td style={{ padding: "10px", color: "#666" }}>{goal.target}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Botones de acción */}
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "15px", marginTop: "20px" }}>
              <button 
                onClick={handleCancel}
                style={{
                  padding: "10px 20px",
                  background: "transparent",
                  color: "#666",
                  border: "1px solid #ddd",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "500"
                }}
              >
                Cancelar
              </button>
              <button 
                onClick={handleSaveChanges}
                style={{
                  padding: "10px 20px",
                  background: "#4CAF50",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "500"
                }}
              >
                Guardar cambios
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Estilos para la animación del mensaje */}
      <style>
        {`
          @keyframes slideIn {
            from {
              transform: translateX(100%);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }
        `}
      </style>
    </div>
  );
}
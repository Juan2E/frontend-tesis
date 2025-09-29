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

export default function Perfil() {
  const navigate = useNavigate();
  const usuario = JSON.parse(localStorage.getItem("usuario")) || { usuario: "Empleado" };

  const [formData, setFormData] = useState({
    nombre: "",
    identificacion: "",
    correo: "",
    departamento: "",
    cargo: "",
    telefono: "",
    fechaIngreso: "",
    recordatorios: "",
    actividades: [],
    sobreMi: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        actividades: checked
          ? [...prev.actividades, value]
          : prev.actividades.filter((act) => act !== value),
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("usuario");
    navigate("/");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Datos enviados:", formData);
    alert("✅ Cambios guardados correctamente");
  };

  return (
    <div style={{ display: "flex", height: "100vh", width: "100vw", background: "#f9fafb" }}>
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
            <Link to="/dashboard" style={navBtnStyle}>📊 Dashboard</Link>
            <Link to="/chat-ia" style={navBtnStyle}>💬 Chat con IA</Link>
            <Link to="/preguntas-diarias" style={navBtnStyle}>📝 Preguntas diarias</Link>
            <Link to="/perfil" style={{ ...navBtnStyle, fontWeight: "bold", color: "#2563eb" }}>
              👤 Perfil
            </Link>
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

      {/* Main Content */}
      <main style={{ flex: 1, padding: "30px", overflowY: "auto" }}>
        <h1 style={{ fontSize: "28px", marginBottom: "20px" }}>
          👋 Hola, {usuario.usuario}
        </h1>

        {/* Formulario de perfil */}
        <form
          onSubmit={handleSubmit}
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          {/* Foto de perfil */}
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <img
              src="https://via.placeholder.com/80"
              alt="Foto de perfil"
              style={{ width: "80px", height: "80px", borderRadius: "50%", border: "1px solid #ddd" }}
            />
            <button type="button" style={{ background: "#eee", padding: "8px 12px", borderRadius: "8px" }}>
              Editar foto
            </button>
          </div>

          {/* Información Personal */}
          <section>
            <h2 style={{ fontSize: "18px", marginBottom: "10px" }}>Información Personal</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <input name="nombre" placeholder="Nombre de usuario" value={formData.nombre} onChange={handleChange} />
              <input name="identificacion" placeholder="Identificación" value={formData.identificacion} onChange={handleChange} />
              <input
                style={{ gridColumn: "span 2" }}
                name="correo"
                placeholder="Correo electrónico"
                value={formData.correo}
                onChange={handleChange}
              />
            </div>
          </section>

          {/* Información adicional */}
          <section>
            <h2 style={{ fontSize: "18px", marginBottom: "10px" }}>Información Adicional</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <select name="departamento" value={formData.departamento} onChange={handleChange}>
                <option value="">Seleccionar departamento</option>
                <option value="TI">TI</option>
                <option value="Recursos Humanos">Recursos Humanos</option>
              </select>
              <input name="cargo" placeholder="Ej: Desarrollador Frontend" value={formData.cargo} onChange={handleChange} />
              <input name="telefono" placeholder="+51 000 000 000" value={formData.telefono} onChange={handleChange} />
              <input type="date" name="fechaIngreso" value={formData.fechaIngreso} onChange={handleChange} />
            </div>
          </section>

          {/* Preferencias */}
          <section>
            <h2 style={{ fontSize: "18px", marginBottom: "10px" }}>Preferencias de bienestar</h2>
            <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
              {["Diario", "Semanal", "Mensual", "Nunca"].map((op) => (
                <label key={op}>
                  <input type="radio" name="recordatorios" value={op} checked={formData.recordatorios === op} onChange={handleChange} />
                  {op}
                </label>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px", marginBottom: "10px" }}>
              {["Meditación", "Respiración", "Música", "Ejercicio", "Escribir", "Caminar"].map((act) => (
                <label key={act}>
                  <input type="checkbox" value={act} checked={formData.actividades.includes(act)} onChange={handleChange} />
                  {act}
                </label>
              ))}
            </div>
            <textarea
              name="sobreMi"
              placeholder="Cuéntanos un poco de ti e intereses"
              value={formData.sobreMi}
              onChange={handleChange}
              style={{ width: "100%", height: "80px", borderRadius: "8px", padding: "8px" }}
            />
          </section>

          <button
            type="submit"
            style={{
              background: "#16a34a",
              color: "#fff",
              padding: "10px",
              borderRadius: "8px",
              fontWeight: "bold",
              border: "none",
              cursor: "pointer",
            }}
          >
            Guardar cambios
          </button>
        </form>
      </main>
    </div>
  );
}

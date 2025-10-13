import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login({ setRol }) {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!usuario.trim() || !password.trim()) {
      setMensaje("⚠️ Por favor ingresa usuario y contraseña");
      return;
    }

    setCargando(true);
    setMensaje("");

    try {
      const res = await axios.post("http://localhost:8080/auth/login", {
        usuario,
        password,
      });

      if (res.data.status === "ok") {
        const usuarioLogueado = {
          // 🚨 CORRECCIÓN: Se añade el ID del usuario, que es necesario para crear grupos
          id: res.data.id, 
          usuario: res.data.usuario,
          rol: res.data.rol,
          token: res.data.token,
        };
        // Ahora se guarda el ID en el localStorage
        localStorage.setItem("usuario", JSON.stringify(usuarioLogueado));

        setRol(res.data.rol);
        setMensaje(`✅ Bienvenido ${res.data.usuario}!`);

        if (res.data.rol === "ADMIN") navigate("/crear-usuario");
        else if (res.data.rol === "EMPLEADO") navigate("/inicio-empleado");
        else if (res.data.rol === "JEFE") navigate("/grupo-trabajo");
      } else {
        setMensaje("❌ Credenciales incorrectas");
      }
    } catch (error) {
      console.error(error);
      setMensaje("⚠️ Error de conexión con el servidor");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(to right, #6a11cb, #2575fc)",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "40px 30px",
          borderRadius: "15px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
          width: "100%",
          maxWidth: "400px",
          textAlign: "center",
        }}
      >
        <h2 style={{ marginBottom: "25px", color: "#333" }}>🔐 Iniciar Sesión</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Usuario"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            required
            style={inputStyle}
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={inputStyle}
          />
          <button
            type="submit"
            disabled={cargando}
            style={{
              ...buttonStyle,
              background: cargando ? "#7aa7e8" : "#007bff",
              cursor: cargando ? "not-allowed" : "pointer",
            }}
          >
            {cargando ? "Ingresando..." : "Ingresar"}
          </button>
        </form>

        {mensaje && (
          <p
            style={{
              marginTop: "20px",
              fontWeight: "bold",
              color: mensaje.includes("✅")
                ? "green"
                : mensaje.includes("❌")
                ? "red"
                : "#b7791f",
            }}
          >
            {mensaje}
          </p>
        )}
      </div>
    </div>
  );
}

const inputStyle = {
  display: "block",
  width: "100%",
  marginBottom: "15px",
  padding: "12px",
  border: "1px solid #ccc",
  borderRadius: "8px",
  fontSize: "16px",
  outline: "none",
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  border: "none",
  borderRadius: "8px",
  color: "white",
  fontSize: "16px",
  fontWeight: "bold",
  transition: "background 0.3s ease",
};
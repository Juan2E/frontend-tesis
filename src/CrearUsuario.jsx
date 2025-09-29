import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function CrearUsuario() {
  const [usuarios, setUsuarios] = useState([]);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [rol, setRol] = useState("EMPLEADO");
  const [mensaje, setMensaje] = useState("");
  const [editandoId, setEditandoId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    obtenerUsuarios();
  }, []);

  const obtenerUsuarios = async () => {
    try {
      const res = await axios.get("http://localhost:8080/usuarios");
      setUsuarios(res.data);
    } catch (err) {
      console.error("Error al cargar usuarios:", err);
    }
  };

  const handleCrearOEditar = async (e) => {
    e.preventDefault();
    try {
      if (editandoId) {
        await axios.put(`http://localhost:8080/usuarios/${editandoId}`, {
          usuario,
          password,
          rol,
        });
        setMensaje("✏️ Usuario actualizado con éxito");
      } else {
        await axios.post("http://localhost:8080/usuarios", {
          usuario,
          password,
          rol,
        });
        setMensaje("✅ Usuario creado con éxito");
      }
      resetFormulario();
      obtenerUsuarios();
    } catch (err) {
      console.error(err);
      setMensaje("❌ Error al guardar el usuario");
    }
  };

  const handleEliminar = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este usuario?")) return;
    try {
      await axios.delete(`http://localhost:8080/usuarios/${id}`);
      setMensaje("🗑️ Usuario eliminado");
      obtenerUsuarios();
    } catch (err) {
      console.error(err);
      setMensaje("❌ Error al eliminar el usuario");
    }
  };

  const handleEditar = (u) => {
    setUsuario(u.usuario);
    setPassword("");
    setRol(u.rol);
    setEditandoId(u.id);
    setMostrarFormulario(true);
  };

  const resetFormulario = () => {
    setUsuario("");
    setPassword("");
    setRol("EMPLEADO");
    setEditandoId(null);
    setMostrarFormulario(false);
  };

  const getColorRol = (rol) => {
    switch (rol) {
      case "ADMIN":
        return "#ff4d4d";
      case "JEFE":
        return "#007bff";
      case "EMPLEADO":
        return "#f0ad4e";
      default:
        return "#333";
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("usuario");
    navigate("/");
  };

  return (
    <>
      {/* CONTENEDOR PRINCIPAL */}
      <div
        style={{
          height: "100vh",
          width: "100vw",
          backgroundColor: "#f8f9fa",
          display: "flex",
          overflow: "hidden",
        }}
      >
        {/* Sidebar */}
        <div
          style={{
            width: "250px",
            backgroundColor: "#2c3e50",
            color: "white",
            padding: "20px 0",
            flexShrink: 0,
            display: "flex",
            flexDirection: "column",
            height: "100%",
          }}
        >
          <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Menú</h2>
          <button style={{ background: "none", color: "white", border: "none", margin: "10px" }}>
            Usuarios
          </button>
          <button style={{ background: "none", color: "white", border: "none", margin: "10px" }}>
            Reportes
          </button>
        </div>

        {/* Main Content */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            height: "100%",
            overflowY: "auto",
            padding: "20px",
          }}
        >
          {/* Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "30px",
              paddingBottom: "15px",
              borderBottom: "1px solid #dee2e6",
            }}
          >
            <div>
              <h1 style={{ margin: 0, color: "#2c3e50" }}>Gestión de Usuarios</h1>
              <p style={{ margin: "5px 0 0", color: "#7f8c8d", fontSize: "14px" }}>
                Administrar Usuarios del Sistema
              </p>
            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              <button
                onClick={() => setMostrarFormulario(true)}
                style={{
                  background: "#007bff",
                  color: "white",
                  padding: "10px 20px",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "500",
                }}
              >
                + Nuevo Usuario
              </button>
              <button
                onClick={handleLogout}
                style={{
                  background: "#e74c3c",
                  color: "white",
                  padding: "10px 20px",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "500",
                }}
              >
                Cerrar Sesión
              </button>
            </div>
          </div>

          {/* Mensajes */}
          {mensaje && (
            <div
              style={{
                padding: "12px 15px",
                marginBottom: "20px",
                borderRadius: "4px",
                backgroundColor: mensaje.includes("❌")
                  ? "#f8d7da"
                  : "#d4edda",
                color: mensaje.includes("❌") ? "#721c24" : "#155724",
                border: `1px solid ${
                  mensaje.includes("❌") ? "#f5c6cb" : "#c3e6cb"
                }`,
              }}
            >
              {mensaje}
            </div>
          )}

          {/* TABLA DE USUARIOS */}
          <table style={{ width: "100%", borderCollapse: "collapse", backgroundColor: "white" }}>
            <thead>
              <tr style={{ background: "#f0f0f0" }}>
                <th style={{ padding: "10px", border: "1px solid #ddd" }}>Usuario</th>
                <th style={{ padding: "10px", border: "1px solid #ddd" }}>Rol</th>
                <th style={{ padding: "10px", border: "1px solid #ddd" }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.length > 0 ? (
                usuarios.map((u) => (
                  <tr key={u.id}>
                    <td style={{ padding: "10px", border: "1px solid #ddd" }}>{u.usuario}</td>
                    <td style={{ padding: "10px", border: "1px solid #ddd", color: getColorRol(u.rol) }}>
                      {u.rol}
                    </td>
                    <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                      <button
                        onClick={() => handleEditar(u)}
                        style={{ marginRight: "10px", background: "#ff9800", color: "white", border: "none", padding: "5px 10px", borderRadius: "5px" }}
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleEliminar(u.id)}
                        style={{ background: "#e74c3c", color: "white", border: "none", padding: "5px 10px", borderRadius: "5px" }}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" style={{ padding: "10px", textAlign: "center", color: "#888" }}>
                    No hay usuarios registrados
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL FUERA DEL CONTENEDOR */}
      {mostrarFormulario && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
        >
          <div
            style={{
              background: "white",
              padding: "30px",
              borderRadius: "10px",
              width: "500px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
            }}
          >
            <h3 style={{ marginTop: 0, marginBottom: "20px", color: "#2c3e50" }}>
              {editandoId ? "Editar Usuario" : "Nuevo Usuario"}
            </h3>
            <form onSubmit={handleCrearOEditar}>
              <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                <input
                  type="text"
                  placeholder="Usuario"
                  value={usuario}
                  onChange={(e) => setUsuario(e.target.value)}
                  required
                  style={{
                    padding: "10px",
                    border: "1px solid #ced4da",
                    borderRadius: "6px",
                  }}
                />
                <input
                  type="password"
                  placeholder={editandoId ? "Nueva contraseña (opcional)" : "Contraseña"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{
                    padding: "10px",
                    border: "1px solid #ced4da",
                    borderRadius: "6px",
                  }}
                />
                <select
                  value={rol}
                  onChange={(e) => setRol(e.target.value)}
                  style={{
                    padding: "10px",
                    border: "1px solid #ced4da",
                    borderRadius: "6px",
                  }}
                >
                  <option value="ADMIN">ADMIN</option>
                  <option value="JEFE">JEFE</option>
                  <option value="EMPLEADO">EMPLEADO</option>
                </select>

                <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
                  <button
                    type="button"
                    onClick={resetFormulario}
                    style={{
                      background: "#6c757d",
                      color: "white",
                      padding: "8px 20px",
                      border: "none",
                      borderRadius: "6px",
                      cursor: "pointer",
                    }}
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    style={{
                      background: editandoId ? "#ff9800" : "#28a745",
                      color: "white",
                      padding: "8px 20px",
                      border: "none",
                      borderRadius: "6px",
                      cursor: "pointer",
                    }}
                  >
                    {editandoId ? "Actualizar" : "Guardar"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

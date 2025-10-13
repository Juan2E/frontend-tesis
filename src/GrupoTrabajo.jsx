import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import CreateGroupModal from "./CreateGroupModal";

const BASE_URL = "http://localhost:8080";
const API_BASE_URL = `${BASE_URL}/api`;

const buttonBaseStyle = {
  background: "#f3f4f6",
  color: "#333",
  border: "none",
  padding: "10px 20px",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "14px",
  textDecoration: "none", // importante para <Link>
  display: "inline-block",
};

export default function GrupoTrabajo() {
  const navigate = useNavigate();

  const usuarioInfo = JSON.parse(localStorage.getItem("usuario")) || {};
  const usuarioId = usuarioInfo.id;
  const esJefe = usuarioInfo.rol?.toUpperCase() === "JEFE";

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [grupos, setGrupos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchGrupos = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/grupos`);
      if (!response.ok) throw new Error("No se pudieron cargar los grupos.");
      const data = await response.json();
      setGrupos(data);
    } catch (err) {
      console.error("Fetch Groups Error:", err);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchGrupos();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("usuario");
    navigate("/");
  };

  const handleCreateGroup = async (newGroupData) => {
    if (!usuarioId)
      throw new Error("ID de usuario no disponible. Intente iniciar sesión de nuevo.");
    const url = `${API_BASE_URL}/grupos/crear?idJefe=${usuarioId}`;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newGroupData),
    });
    if (!response.ok) throw new Error(await response.text());
    fetchGrupos();
  };

  const renderGrupos = () => {
    if (isLoading)
      return (
        <p style={{ color: "#3b82f6", gridColumn: "1 / -1", textAlign: "center" }}>
          Cargando grupos...
        </p>
      );
    if (error)
      return (
        <p style={{ color: "#ef4444", gridColumn: "1 / -1", textAlign: "center" }}>
          Error al cargar: {error}
        </p>
      );
    if (grupos.length === 0)
      return (
        <p style={{ color: "#666", gridColumn: "1 / -1", textAlign: "center" }}>
          No hay grupos disponibles. {esJefe && "¡Crea uno!"}
        </p>
      );

    return grupos.map((grupo) => (
      <GrupoCard
        key={grupo.id_grupo || grupo.id}
        grupo={grupo}
        onEmpleadoAdded={fetchGrupos}
      />
    ));
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        background: "#f9fafb",
        padding: "30px",
        overflowY: "auto",
      }}
    >
      <CreateGroupModal
        isVisible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        onCreate={handleCreateGroup}
      />

      <div style={{ marginBottom: "30px" }}>
        <h1 style={{ fontSize: "28px", marginBottom: "5px", fontWeight: "bold" }}>
          Supervisor
        </h1>
        <p style={{ color: "#666", fontSize: "16px", marginBottom: "20px" }}>
          {usuarioInfo.rol || "Cargando Rol"} - {usuarioInfo.usuario || "Usuario"}
        </p>

        <div style={{ marginBottom: "30px" }}>
          <h2 style={{ fontSize: "20px", marginBottom: "15px", fontWeight: "600" }}>
            Grupos de Trabajo
          </h2>
          <p style={{ color: "#666", marginBottom: "15px", fontSize: "14px" }}>
            Gestión de equipos y colaboradores
          </p>

          <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
            {esJefe && (
              <button
                onClick={() => setIsModalVisible(true)}
                style={{
                  background: "#3b82f6",
                  color: "white",
                  border: "none",
                  padding: "10px 20px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "14px",
                }}
              >
                + Crear Grupo
              </button>
            )}

            <Link to="/Llamada" style={buttonBaseStyle}>
              Llamadas
            </Link>
            <Link to="/Reporte" style={buttonBaseStyle}>
              Reportes
            </Link>
            <Link to="/grupo-trabajo" style={buttonBaseStyle}>
              Grupos
            </Link>
            <Link to="/empleado" style={buttonBaseStyle}>
              Empleado
            </Link>
            <Link to="/agendar-sesion" style={buttonBaseStyle}>
              Agendar Sesión
            </Link>

            <button
              onClick={handleLogout}
              style={{
                ...buttonBaseStyle,
                background: "#ef4444",
                color: "white",
                marginLeft: "auto",
              }}
            >
              Cerrar Sesión
            </button>
          </div>
        </div>

        <div
          style={{ height: "1px", background: "#e5e7eb", margin: "20px 0" }}
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        <MetricCard title="Total Grupos" value={grupos.length || "0"} />
        <MetricCard title="Miembros Activos" value="0" />
        <MetricCard title="Proyectos Activos" value="0" />
        <MetricCard title="Eficiencia Promedio" value="0%" />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "20px",
        }}
      >
        {renderGrupos()}
      </div>
    </div>
  );
}

function MetricCard({ title, value }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "12px",
        padding: "20px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
        textAlign: "center",
      }}
    >
      <h3 style={{ fontSize: "14px", color: "#666", marginBottom: "10px" }}>
        {title}
      </h3>
      <p style={{ fontSize: "24px", fontWeight: "bold", color: "#333" }}>
        {value}
      </p>
    </div>
  );
}

// --- MODAL PARA AGREGAR EMPLEADOS ---
function AddEmpleadoModal({ isVisible, onClose, onAdd, empleados }) {
  const [selectedId, setSelectedId] = useState("");

  if (!isVisible) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.4)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "10px",
          width: "320px",
          textAlign: "center",
        }}
      >
        <h3 style={{ marginBottom: "15px" }}>Agregar Empleado</h3>
        <select
          value={selectedId}
          onChange={(e) => setSelectedId(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "15px" }}
        >
          <option value="">Seleccionar empleado</option>
          {empleados.map((emp) => (
            <option key={emp.id} value={emp.id}>
              {emp.usuario}
            </option>
          ))}
        </select>
        <button
          onClick={() => {
            if (!selectedId) {
              alert("Selecciona un empleado antes de agregar.");
              return;
            }
            onAdd(selectedId);
          }}
          style={{
            background: "#3b82f6",
            color: "white",
            border: "none",
            padding: "8px 16px",
            borderRadius: "6px",
            marginRight: "10px",
            cursor: "pointer",
          }}
        >
          Agregar
        </button>
        <button
          onClick={onClose}
          style={{
            background: "#e5e7eb",
            border: "none",
            padding: "8px 16px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Cancelar
        </button>
      </div>
    </div>
  );
}

// --- TARJETA DE GRUPO ---
function GrupoCard({ grupo, onEmpleadoAdded }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [empleados, setEmpleados] = useState([]);

  const fetchEmpleados = async () => {
    const res = await fetch(`${BASE_URL}/usuarios/rol/EMPLEADO`);
    const data = await res.json();
    setEmpleados(data);
  };

  const handleAddEmpleado = async (idEmpleado) => {
    const idGrupo = grupo.id_grupo || grupo.id;
    const res = await fetch(
      `${API_BASE_URL}/grupos/${idGrupo}/agregarEmpleado?idEmpleado=${idEmpleado}`,
      {
        method: "POST",
      }
    );
    if (res.ok) {
      setIsModalOpen(false);
      onEmpleadoAdded();
    } else {
      alert("Error al agregar empleado");
    }
  };

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "12px",
        padding: "20px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
        border: "1px solid #e5e7eb",
      }}
    >
      <h3
        style={{
          fontSize: "16px",
          fontWeight: "600",
          marginBottom: "10px",
          color: "#333",
        }}
      >
        {grupo.nombre}
      </h3>
      <p style={{ fontSize: "14px", color: "#666", marginBottom: "15px" }}>
        {grupo.descripcion || "Sin descripción"}
      </p>

      <button
        onClick={() => {
          fetchEmpleados();
          setIsModalOpen(true);
        }}
        style={{
          background: "#3b82f6",
          color: "white",
          border: "none",
          padding: "8px 16px",
          borderRadius: "6px",
          cursor: "pointer",
          marginBottom: "10px",
        }}
      >
        + Agregar Empleado
      </button>

      <AddEmpleadoModal
        isVisible={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddEmpleado}
        empleados={empleados}
      />
    </div>
  );
}

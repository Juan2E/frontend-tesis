import React from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  CheckCircle,
  XCircle,
  LogOut,
  FileText,
  Users,
  User,
  Calendar,
} from "lucide-react";

export default function EstadisticasLlamadas({ handleLogout }) {
  const empleadosData = [
    { nombre: "María G.", progreso: 0.9 },
    { nombre: "Carlos R.", progreso: 0.8 },
    { nombre: "Luis P.", progreso: 0.85 },
    { nombre: "Ana M.", progreso: 0.5 },
    { nombre: "Sofía L.", progreso: 0.88 },
    { nombre: "Carmen H.", progreso: 0.92 },
  ];

  const buttonBaseStyle = {
    background: "#f3f4f6",
    color: "#333",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    textDecoration: "none",
    display: "inline-block",
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        background: "#f9fafb",
        display: "flex",
        flexDirection: "column",
        padding: "30px",
        overflowY: "auto",
      }}
    >
      {/* Header principal */}
      <div style={{ marginBottom: "30px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "5px" }}>
          Estadísticas de Llamadas
        </h1>
        <p style={{ color: "#666", fontSize: "16px", marginBottom: "20px" }}>
          Monitoreo de actividades telefónicas del equipo
        </p>

        {/* Botones de navegación */}
        <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
          <Link to="/Llamada" style={buttonBaseStyle}>
            <Phone style={{ width: "18px", marginRight: "8px" }} /> Llamadas
          </Link>
          <Link to="/Reporte" style={buttonBaseStyle}>
            <FileText style={{ width: "18px", marginRight: "8px" }} /> Reportes
          </Link>
          <Link to="/grupo-trabajo" style={buttonBaseStyle}>
            <Users style={{ width: "18px", marginRight: "8px" }} /> Grupos
          </Link>
          <Link to="/empleado" style={buttonBaseStyle}>
            <User style={{ width: "18px", marginRight: "8px" }} /> Empleado
          </Link>
          <Link to="/agendar-sesion" style={buttonBaseStyle}>
            <Calendar style={{ width: "18px", marginRight: "8px" }} /> Agendar Sesión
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
            <LogOut style={{ width: "18px", marginRight: "8px" }} /> Cerrar Sesión
          </button>
        </div>
      </div>

      <div style={{ height: "1px", background: "#e5e7eb", margin: "20px 0" }} />

      {/* Métricas principales */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        <MetricCard
          title="Total Llamadas"
          value="248"
          icon={<Phone style={{ color: "#0d9488", width: "26px" }} />}
        />
        <MetricCard
          title="Exitosas"
          value="7"
          icon={<CheckCircle style={{ color: "#16a34a", width: "26px" }} />}
        />
        <MetricCard
          title="Perdidas"
          value="40"
          icon={<XCircle style={{ color: "#dc2626", width: "26px" }} />}
        />
      </div>

      {/* Gráfico de progreso */}
      <div
        style={{
          background: "#fff",
          borderRadius: "12px",
          padding: "25px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
          border: "1px solid #e5e7eb",
          flex: "1",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <h2 style={{ fontSize: "20px", fontWeight: "600", color: "#333" }}>
            Llamadas por Empleado
          </h2>
          <div style={{ display: "flex", alignItems: "center", fontSize: "13px", color: "#555" }}>
            <span
              style={{
                width: "10px",
                height: "10px",
                backgroundColor: "#2563eb",
                borderRadius: "50%",
                marginRight: "6px",
              }}
            ></span>
            Llamadas Realizadas
          </div>
        </div>

        {/* Barras de progreso */}
        <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          {empleadosData.map((emp, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center" }}>
              <span style={{ width: "100px", fontSize: "14px", color: "#444" }}>
                {emp.nombre}
              </span>
              <div
                style={{
                  flex: 1,
                  height: "14px",
                  background: "#e5e7eb",
                  borderRadius: "7px",
                  marginLeft: "10px",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    width: `${emp.progreso * 100}%`,
                    height: "100%",
                    background: "#2563eb",
                    borderRadius: "7px",
                    transition: "width 0.3s ease",
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "13px",
            color: "#666",
            marginTop: "25px",
            paddingTop: "15px",
            borderTop: "1px solid #eee",
          }}
        >
          <p>Meta diaria: 10 llamadas</p>
          <p>Última actualización: hace 5 minutos</p>
        </div>
      </div>
    </div>
  );
}

// --- COMPONENTE MÉTRICAS ---
function MetricCard({ title, value, icon }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "12px",
        padding: "20px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
        border: "1px solid #e5e7eb",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div>
        <p style={{ fontSize: "14px", color: "#666", marginBottom: "8px" }}>
          {title}
        </p>
        <p style={{ fontSize: "28px", fontWeight: "bold", color: "#333" }}>
          {value}
        </p>
      </div>
      <div
        style={{
          background: "#f0fdfa",
          padding: "10px",
          borderRadius: "10px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </div>
    </div>
  );
}

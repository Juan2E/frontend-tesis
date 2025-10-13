import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FileText,
  Users,
  User,
  Calendar,
  Phone,
  CheckSquare,
  Clock,
  Star,
  Download,
  FileCheck,
  User as UserIcon,
  LogOut,
} from "lucide-react";

const NavIcon = ({ to, icon: Icon, label }) => {
  const location = useLocation();
  const isActive = location.pathname.toLowerCase() === to.toLowerCase();

  const linkStyle = {
    display: "flex",
    alignItems: "center",
    padding: "12px 16px",
    margin: "6px 10px",
    borderRadius: "10px",
    textDecoration: "none",
    fontSize: "15px",
    fontWeight: isActive ? "600" : "500",
    color: isActive ? "#fff" : "#444",
    background: isActive ? "#0d9488" : "transparent",
    boxShadow: isActive ? "0 3px 8px rgba(0,0,0,0.15)" : "none",
    transition: "all 0.3s ease",
  };

  const iconStyle = { width: "20px", height: "20px", marginRight: "10px" };

  const handleHover = (e) => {
    if (!isActive) e.currentTarget.style.background = "#f2f2f2";
  };
  const handleLeave = (e) => {
    if (!isActive) e.currentTarget.style.background = "transparent";
  };

  return (
    <Link to={to} style={linkStyle} onMouseEnter={handleHover} onMouseLeave={handleLeave}>
      <Icon style={iconStyle} />
      {label}
    </Link>
  );
};

export default function ReportesProductividad({ handleLogout }) {
  const navItems = [
    { to: "/llamadas", label: "Llamadas", icon: Phone },
    { to: "/reporte", label: "Reportes", icon: FileText },
    { to: "/grupo-trabajo", label: "Grupos", icon: Users },
    { to: "/empleado", label: "Empleado", icon: UserIcon },
    { to: "/agendarsesion", label: "Agendar Sesión", icon: Calendar },
  ];

  const reportesPorDepartamento = [
    { nombre: "Ventas", progreso: 0.95 },
    { nombre: "Marketing", progreso: 0.85 },
    { nombre: "Desarrollo", progreso: 0.9 },
    { nombre: "Soporte", progreso: 0.45 },
    { nombre: "Recursos", progreso: 0.78 },
  ];

  const tiposReportes = [
    { nombre: "Informes de análisis", cantidad: 68 },
    { nombre: "Análisis de proyectos", cantidad: 43 },
    { nombre: "Reportes de incidencias", cantidad: 28 },
    { nombre: "Evaluaciones", cantidad: 17 },
  ];

  // ====== ESTILOS GENERALES ======
  const containerStyle = {
    display: "flex",
    flexDirection: "row",
    width: "100vw",
    height: "100vh",
    backgroundColor: "#f8fafc",
    overflow: "hidden",
    fontFamily: "Inter, sans-serif",
  };

  const sidebarStyle = {
    width: "250px",
    backgroundColor: "#fff",
    boxShadow: "4px 0 12px rgba(0,0,0,0.05)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  };

  const headerStyle = {
    display: "flex",
    alignItems: "center",
    padding: "20px",
    borderBottom: "1px solid #eee",
  };

  const mainStyle = {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "stretch",
    padding: "40px",
    overflowY: "auto",
  };

  const cardStyle = (color) => ({
    backgroundColor: "#fff",
    borderRadius: "15px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.05)",
    padding: "20px",
    textAlign: "center",
    borderTop: `4px solid ${color}`,
  });

  const progressBarContainer = {
    backgroundColor: "#e5e7eb",
    borderRadius: "10px",
    height: "20px",
    overflow: "hidden",
    marginLeft: "15px",
    flex: 1,
  };

  const footerNote = {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "12px",
    color: "#888",
    borderTop: "1px solid #eee",
    paddingTop: "10px",
    marginTop: "15px",
  };

  return (
    <div style={containerStyle}>
      {/* Sidebar */}
      <aside style={sidebarStyle}>
        <div>
          <div style={headerStyle}>
            <UserIcon
              style={{
                width: "40px",
                height: "40px",
                backgroundColor: "#f3f4f6",
                borderRadius: "50%",
                padding: "6px",
                marginRight: "12px",
                color: "#444",
              }}
            />
            <div>
              <h2 style={{ fontSize: "15px", fontWeight: "600", color: "#222" }}>
                Supervisor
              </h2>
              <p style={{ fontSize: "12px", color: "#777" }}>Jefe - Supervisión Activa</p>
            </div>
          </div>

          <nav style={{ marginTop: "15px" }}>
            {navItems.map((item) => (
              <NavIcon key={item.to} {...item} />
            ))}
          </nav>
        </div>

        <button
          onClick={handleLogout}
          style={{
            border: "none",
            background: "none",
            color: "#666",
            padding: "18px",
            borderTop: "1px solid #eee",
            fontSize: "14px",
            display: "flex",
            alignItems: "center",
            cursor: "pointer",
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#dc2626")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#666")}
        >
          <LogOut
            style={{
              width: "18px",
              height: "18px",
              marginRight: "8px",
              transform: "rotate(180deg)",
            }}
          />
          Salir
        </button>
      </aside>

      {/* Contenido Principal */}
      <main style={mainStyle}>
        {/* Encabezado */}
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "30px" }}>
          <div>
            <h1 style={{ fontSize: "28px", fontWeight: "700", color: "#111" }}>
              Reportes de Productividad
            </h1>
            <p style={{ color: "#6b7280", fontSize: "14px" }}>
              Análisis de rendimiento y entregables del equipo
            </p>
          </div>
          <button
            style={{
              backgroundColor: "#0d9488",
              color: "#fff",
              border: "none",
              borderRadius: "10px",
              padding: "10px 18px",
              fontWeight: "600",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              transition: "background 0.3s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#0f766e")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#0d9488")}
          >
            <Download style={{ width: "18px", height: "18px", marginRight: "8px" }} />
            Exportar datos
          </button>
        </div>

        {/* KPIs */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
            marginBottom: "40px",
          }}
        >
          <div style={cardStyle("#14b8a6")}>
            <FileCheck style={{ color: "#14b8a6", width: "24px", height: "24px" }} />
            <p style={{ fontSize: "20px", fontWeight: "700", color: "#111" }}>248</p>
            <p style={{ fontSize: "12px", color: "#777" }}>Reportes Entregados</p>
          </div>
          <div style={cardStyle("#22c55e")}>
            <CheckSquare style={{ color: "#22c55e", width: "24px", height: "24px" }} />
            <p style={{ fontSize: "20px", fontWeight: "700", color: "#111" }}>89%</p>
            <p style={{ fontSize: "12px", color: "#777" }}>En Tiempo</p>
          </div>
          <div style={cardStyle("#facc15")}>
            <Star style={{ color: "#facc15", width: "24px", height: "24px" }} />
            <p style={{ fontSize: "20px", fontWeight: "700", color: "#111" }}>8.7</p>
            <p style={{ fontSize: "12px", color: "#777" }}>Calidad Promedio</p>
          </div>
          <div style={cardStyle("#fb923c")}>
            <Clock style={{ color: "#fb923c", width: "24px", height: "24px" }} />
            <p style={{ fontSize: "20px", fontWeight: "700", color: "#111" }}>12</p>
            <p style={{ fontSize: "12px", color: "#777" }}>Pendientes</p>
          </div>
        </div>

        {/* Reportes por departamento */}
        <div
          style={{
            background: "#fff",
            borderRadius: "15px",
            padding: "25px",
            boxShadow: "0 3px 10px rgba(0,0,0,0.05)",
            marginBottom: "30px",
          }}
        >
          <h2 style={{ fontSize: "18px", fontWeight: "600", color: "#222", marginBottom: "20px" }}>
            Reportes por departamento
          </h2>
          {reportesPorDepartamento.map((dep, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", marginBottom: "12px" }}>
              <p style={{ width: "90px", fontSize: "13px", color: "#555" }}>{dep.nombre}</p>
              <div style={progressBarContainer}>
                <div
                  style={{
                    background: "#2563eb",
                    height: "100%",
                    width: `${dep.progreso * 100}%`,
                    borderRadius: "10px",
                    transition: "width 0.4s ease",
                  }}
                ></div>
              </div>
            </div>
          ))}
          <div style={footerNote}>
            <p>Meta mensual: 50 reportes por departamento</p>
            <p>Periodo: Septiembre 2025</p>
          </div>
        </div>

        {/* Sección inferior */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "25px" }}>
          {/* Top 3 Empleados */}
          <div
            style={{
              background: "#fff",
              borderRadius: "15px",
              padding: "25px",
              boxShadow: "0 3px 10px rgba(0,0,0,0.05)",
            }}
          >
            <h2 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "15px" }}>
              Top 3 Empleados
            </h2>
            {["Laura Martinez", "Roberto Silva", "Patricia Gomez"].map((n, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", marginBottom: "10px" }}>
                <div
                  style={{
                    width: "25px",
                    height: "25px",
                    borderRadius: "50%",
                    color: "#fff",
                    background: i === 0 ? "#22c55e" : i === 1 ? "#0d9488" : "#3b82f6",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "12px",
                    fontWeight: "700",
                    marginRight: "10px",
                  }}
                >
                  {i + 1}
                </div>
                <span style={{ fontSize: "14px", color: "#333" }}>{n}</span>
              </div>
            ))}
          </div>

          {/* Tipos de Reportes */}
          <div
            style={{
              background: "#fff",
              borderRadius: "15px",
              padding: "25px",
              boxShadow: "0 3px 10px rgba(0,0,0,0.05)",
            }}
          >
            <h2 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "15px" }}>
              Tipos de Reportes
            </h2>
            {tiposReportes.map((r, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "14px",
                  marginBottom: "10px",
                }}
              >
                <p style={{ color: "#444" }}>{r.nombre}</p>
                <span style={{ color: "#0d9488", fontWeight: "600" }}>{r.cantidad}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaPhone,
  FaChartLine,
  FaUsers,
  FaUserTie,
  FaCalendarAlt,
  FaSignOutAlt,
  FaUser,
  FaCheckCircle,
  FaClipboardCheck,
  FaClock,
} from 'react-icons/fa';

// --- Componentes Reutilizables ---
const Header = ({ title, subtitle }) => (
  <header style={{ display: 'flex', flexDirection: 'column', marginBottom: '16px' }}>
    <h1 style={{ fontSize: '28px', fontWeight: 700 }}>{title}</h1>
    <p style={{ fontSize: '14px', color: '#6b7280' }}>{subtitle}</p>
  </header>
);

const MetricCard = ({ icon: Icon, value, label, color, highlight }) => {
  const cardStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '16px',
    borderRadius: '15px',
    boxShadow: '0 3px 10px rgba(0,0,0,0.05)',
    backgroundColor: highlight ? '#fff' : '#d1fae5',
    borderTop: highlight ? `4px solid ${color}` : 'none',
  };

  return (
    <div style={cardStyle}>
      <div style={{ fontSize: '14px', fontWeight: 600, color, marginBottom: '8px' }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <span style={{ fontSize: '20px', fontWeight: 700, color }}>{value}</span>
        {Icon && <Icon style={{ marginLeft: '8px', fontSize: '20px', color }} />}
      </div>
    </div>
  );
};

const ProgressBar = ({ label, percentage, color }) => (
  <div style={{ marginBottom: '12px' }}>
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '13px',
        fontWeight: 500,
        marginBottom: '4px',
      }}
    >
      <span>{label}</span>
      <span>{percentage}%</span>
    </div>
    <div
      style={{
        width: '100%',
        backgroundColor: '#e5e7eb',
        borderRadius: '10px',
        height: '10px',
      }}
    >
      <div
        style={{
          width: `${percentage}%`,
          height: '100%',
          borderRadius: '10px',
          backgroundColor: color,
          transition: 'width 0.4s ease',
        }}
      ></div>
    </div>
  </div>
);

// --- Sidebar ---
const NavItem = ({ icon: Icon, label, to, isActive, isBottom }) => (
  <Link
    to={to}
    style={{
      display: 'flex',
      alignItems: 'center',
      padding: '12px',
      marginBottom: '6px',
      borderRadius: '10px',
      textDecoration: 'none',
      fontWeight: isActive ? 600 : 500,
      color: isActive ? '#fff' : '#444',
      backgroundColor: isActive ? '#0d9488' : 'transparent',
      boxShadow: isActive ? '0 3px 8px rgba(0,0,0,0.15)' : 'none',
      marginTop: isBottom ? 'auto' : undefined,
      transition: 'all 0.3s ease',
    }}
  >
    <Icon style={{ width: '20px', height: '20px', marginRight: '10px' }} />
    <span>{label}</span>
  </Link>
);

const Sidebar = () => {
  const navItems = [
    { icon: FaPhone, label: 'Llamadas', to: '/Llamada' },
    { icon: FaChartLine, label: 'Reportes', to: '/Reporte' },
    { icon: FaUsers, label: 'Grupos', to: '/grupo-trabajo' },
    { icon: FaUserTie, label: 'Empleado', to: '/empleado', isActive: true },
    { icon: FaCalendarAlt, label: 'Agendar Sesión', to: '/sesiones' },
  ];

  return (
    <aside
      style={{
        width: '250px',
        backgroundColor: '#fff',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxShadow: '4px 0 12px rgba(0,0,0,0.05)',
        height: '100vh',
        position: 'fixed',
        top: 0,
        left: 0,
      }}
    >
      <div>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px', padding: '6px' }}>
          <FaUser
            style={{
              width: '40px',
              height: '40px',
              backgroundColor: '#f3f4f6',
              borderRadius: '50%',
              padding: '6px',
              marginRight: '12px',
              color: '#444',
            }}
          />
          <div>
            <h2 style={{ fontSize: '15px', fontWeight: 600, color: '#222' }}>Supervisor</h2>
            <p style={{ fontSize: '12px', color: '#777' }}>Jefe - Supervisión Activa</p>
          </div>
        </div>
        <nav>
          {navItems.map((item, idx) => (
            <NavItem key={idx} {...item} />
          ))}
        </nav>
      </div>
      <NavItem icon={FaSignOutAlt} label="Salir" to="/logout" isBottom />
    </aside>
  );
};

// --- Secciones ---
const MonthlyProductivity = () => (
  <section
    style={{
      backgroundColor: '#fff',
      padding: '16px',
      borderRadius: '15px',
      boxShadow: '0 3px 10px rgba(0,0,0,0.05)',
      width: '100%',
    }}
  >
    <Header title="Productividad Mensual" subtitle="Resumen general del equipo" />
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
      <MetricCard icon={FaCheckCircle} label="Cumplimiento" value="92%" color="#10b981" highlight />
      <MetricCard icon={FaClipboardCheck} label="Tareas Completadas" value="47" color="#3b82f6" />
      <MetricCard icon={FaClock} label="Horas Trabajadas" value="176h" color="#f59e0b" />
    </div>
  </section>
);

const TeamProgress = () => (
  <section
    style={{
      backgroundColor: '#fff',
      padding: '16px',
      borderRadius: '15px',
      boxShadow: '0 3px 10px rgba(0,0,0,0.05)',
      width: '100%',
    }}
  >
    <Header title="Progreso del Equipo" subtitle="Estado de objetivos y desempeño" />
    <ProgressBar label="Objetivos de ventas" percentage={85} color="#3b82f6" />
    <ProgressBar label="Atención al cliente" percentage={72} color="#10b981" />
    <ProgressBar label="Resolución de incidencias" percentage={90} color="#f59e0b" />
  </section>
);

const EmployeeOfTheMonth = () => (
  <section
    style={{
      backgroundColor: '#fff',
      padding: '16px',
      borderRadius: '15px',
      boxShadow: '0 3px 10px rgba(0,0,0,0.05)',
      textAlign: 'center',
      width: '100%',
    }}
  >
    <Header title="Empleado del Mes" subtitle="Reconocimiento por desempeño" />
    <FaUserTie style={{ fontSize: '60px', color: '#0d9488', marginBottom: '10px' }} />
    <h3 style={{ fontSize: '18px', fontWeight: 600 }}>María López</h3>
    <p style={{ fontSize: '14px', color: '#6b7280' }}>Cumplimiento del 98%</p>
  </section>
);

// --- Dashboard Principal ---
const EmployeeDashboard = () => {
  return (
    <div
      style={{
        display: 'flex',
        height: '100vh',
        width: '100vw',
        backgroundColor: '#f3f4f6',
        overflow: 'hidden',
      }}
    >
      <Sidebar />
      <main
        style={{
          flex: 1,
          padding: '24px',
          marginLeft: '250px', // espacio para el sidebar fijo
          height: '100vh',
          overflowY: 'auto',
        }}
      >
        <Header title="Panel del Empleado" subtitle="Resumen general del desempeño" />

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
          <MonthlyProductivity />
          <EmployeeOfTheMonth />
        </div>

        <div style={{ marginTop: '20px' }}>
          <TeamProgress />
        </div>
      </main>
    </div>
  );
};

export default EmployeeDashboard;
